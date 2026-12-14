// Exercise the shipped WASM and JS glue together, offline, with throwaway
// device keys. No mesh, real profile, installed app or npm packages needed.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import {
  BrowserTls, browser_chat, browser_chat_channel, browser_chat_proof,
  browser_chat_thread, browser_incoming_key, browser_profile, initSync,
} from "../app/runtime/ams-browser-core.js";

const module = await readFile(new URL("../app/runtime/ams-browser-core_bg.wasm", import.meta.url));
initSync({ module });

function deviceId(bytes) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz234567";
  let bits = 0, word = 0, id = "";
  for (const byte of bytes) {
    word = (word << 8) | byte;
    bits += 8;
    while (bits >= 5) id += alphabet[(word >>> (bits -= 5)) & 31];
  }
  return bits ? id + alphabet[(word << (5 - bits)) & 31] : id;
}

async function identity() {
  const key = await crypto.subtle.generateKey("Ed25519", true, ["sign", "verify"]);
  const raw = new Uint8Array(await crypto.subtle.exportKey("raw", key.publicKey));
  return { id: deviceId(raw), pkcs8: new Uint8Array(await crypto.subtle.exportKey("pkcs8", key.privateKey)) };
}

const [alice, bob, other] = await Promise.all([identity(), identity(), identity()]);

function pair(t, server = bob) {
  const client = new BrowserTls(alice.pkcs8.slice(), bob.id, true);
  const host = new BrowserTls(server.pkcs8.slice(), alice.id, false);
  t.after(() => { client.free(); host.free(); });
  assert.equal(client.ready(), false);
  assert.equal(host.open(client.flight()), undefined);
  assert.equal(host.ready(), false);
  return { client, host };
}

test("browser profile matches the homepage release and advertises Chat", async () => {
  const profile = JSON.parse(browser_profile(alice.id, "Browser", 1, Date.now(), JSON.stringify({capabilities: [], claimable: false})));
  assert.equal(profile.version, "0.5.2");
  const homepage = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.ok(homepage.includes(`AllMyStuff v${profile.version} <span>MyOwnMesh`));
  assert.ok(profile.features.includes("chat"));
  assert.equal(browser_chat_channel(), "allmystuff/chat/v1");
});

test("mesh chat binds a shared thread to the two authenticated identities", () => {
  const fleet = browser_chat_proof(alice.id, "sample fleet");
  const sibling = browser_chat_proof(other.id, "sample fleet");
  const solo = browser_chat_proof(bob.id);
  const a = JSON.parse(fleet).key, b = JSON.parse(solo).key;
  const thread = "fleet:mesh:" + [a, b].sort().join(".");
  assert.equal(browser_chat_thread(b, alice.id, fleet), thread);
  assert.equal(browser_chat_thread(b, other.id, sibling), thread);
  assert.equal(browser_chat_thread(a, bob.id, solo), thread);
  assert.equal(browser_chat_thread(a, other.id, sibling), undefined);
  assert.equal(browser_chat_thread(b, other.id, fleet), undefined);
  assert.equal(browser_chat_thread(a, other.id, solo), undefined);

  const book = mesh_id => JSON.stringify({ me: other.id, mesh_id, peers: {}, now: Date.now(), name: "Phone" });
  const line = { id: "ab".repeat(16), thread, at: 1, name: "Bob", author: bob.id, text: "Hi" };
  const history = JSON.stringify({ action: "history", line });
  assert.equal(JSON.parse(browser_chat(book(a), history)).allowed, true);
  assert.equal(JSON.parse(browser_chat(book(JSON.parse(browser_chat_proof(other.id)).key), history)).allowed, false);
  // Archive access alone cannot send a message without a live or remembered route.
  const send = JSON.stringify({ action: "send", thread, text: "Hello", nonce: line.id });
  assert.ok(JSON.parse(browser_chat(book(a), send)).error);
});

test("dismissals follow the desktop resource key across console grants and restarts", () => {
  const key = (media, scope, role = "provide", peer = alice.id) => browser_incoming_key(JSON.stringify({
    id: "grant", role, media, capability: peer + ":" + scope,
  }));
  const digest = scope => createHash("sha256").update(alice.id + "\0" + scope).digest("hex");
  const consoleKey = digest("console");
  assert.equal(key("display", "screen:1", "provide", alice.id + "-ABC12"), consoleKey);
  assert.equal(key("input", "control", "consume"), consoleKey);
  assert.equal(key("audio", "system-audio"), consoleKey);
  assert.equal(key("clipboard", "clipboard", "both"), consoleKey);
  assert.notEqual(key("display", "screen", "provide", bob.id), consoleKey);
  assert.equal(key("generic", "terminal"), digest("Generic:Provide:terminal"));
  assert.notEqual(key("storage", "folder:A"), key("storage", "folder:B"));
});

test("hybrid TLS rejects a device with a different signing key", t => {
  const { client, host } = pair(t, other);
  assert.throws(() => client.open(host.flight()));
  assert.equal(client.ready(), false);
});

test("hybrid TLS carries fragmented frames in both directions and rejects tampering", t => {
  const { client, host } = pair(t);
  client.open(host.flight());
  host.open(client.flight());
  assert.ok(client.ready() && host.ready());
  const prefix = Uint8Array.of(0, 77, 79, 77, 84, 76, 83, 1);
  const data = new Uint8Array(256 * 1024).fill(65);
  for (const [sender, receiver] of [[client, host], [host, client]]) {
    const wire = sender.seal(data);
    assert.deepEqual(wire.slice(0, prefix.length), prefix);
    assert.equal(Buffer.from(wire).includes(data.subarray(0, 128)), false);
    for (let i = prefix.length; i < wire.length; i += 65535 - prefix.length) {
      const payload = wire.subarray(i, i + 65535 - prefix.length);
      const frame = receiver.open(Buffer.concat([prefix, payload]));
      if (i + payload.length < wire.length) assert.equal(frame, undefined);
      else assert.deepEqual(frame, data);
    }
  }
  const altered = client.seal(data.subarray(0, 128));
  altered[altered.length - 1] ^= 1;
  assert.throws(() => host.open(altered));
});

const workerCode = await readFile(new URL("../app/notifications-sw.js", import.meta.url), "utf8");
function worker(windows = [], silent = false) {
  const events = new Map(), banners = [], opened = [];
  const scope = "https://example.org/app/";
  const self = {
    registration:{ scope, async showNotification(title,opts) { banners.push({ title,...opts }); } },
    caches:{ async match(url) { return silent && url === scope + "silent"; } },
    clients:{
      async matchAll() { return windows; },
      async openWindow(url) { opened.push(url); },
    },
    addEventListener(type,handler) { events.set(type,handler); },
  };
  runInNewContext(workerCode,{self,URL});
  async function emit(type,event) {
    let operation;
    events.get(type)({...event,waitUntil(p) { operation=p; }});
    assert.ok(operation,"keep worker alive until the operation completes");
    await operation;
  }
  return {events,banners,opened,emit};
}

test("a closed browser gets a generic Chat notification, never peer-controlled content or a link", async () => {
  const {emit,events,banners,opened} = worker([],true);
  assert.ok(!events.has("fetch"));
  await emit("push",{data:{text:()=>"private message",json:()=>({url:"https://other.invalid/"})}});
  assert.equal(banners.length,1);
  assert.equal(banners[0].title,"AllMyStuff");
  assert.equal(banners[0].silent,true);
  assert.equal(banners[0].tag,"ams-chat");
  assert.ok(!JSON.stringify(banners).includes("private message"));
  let closed=false;
  await emit("notificationclick",{notification:{...banners[0],close(){closed=true;}}});
  assert.equal(closed,true);
  assert.deepEqual(opened,["https://example.org/app/#push-chat"]);
});

test("clicks reuse an open app, skip other pages and resolve only local history IDs", async () => {
  const messages=[];
  let focused=false;
  const {emit,opened}=worker([
    {url:"https://example.org/",focus(){throw Error("wrong page");}},
    {url:"https://example.org/app/index.html",async focus(){focused=true;},postMessage(m){messages.push(m);}},
  ]);
  const click=data=>emit("notificationclick",{notification:{data,close(){}}});
  await click({id:123});
  await click({id:"https://other.invalid"});
  await click({chat:true});
  assert.equal(focused,true);
  assert.equal(opened.length,0);
  assert.deepEqual(messages.map(m=>[m.type,m.id]),[
    ["ams-notification",123],["ams-notification",0],["ams-chat",undefined],
  ]);
});
