// Exercise the shipped WASM and JS glue together, offline, with throwaway
// device keys. No mesh, real profile, installed app or npm packages needed.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import {
  BrowserRouteSession, BrowserTls, browser_chat, browser_chat_channel, browser_chat_proof,
  browser_fleet_network, browser_fleet_prepare, browser_verify_fleet,
  browser_chat_thread, browser_incoming_key, browser_profile, initSync, mesh_display_id,
} from "../app/runtime/ams-browser-core.js";

import { ChatDevice, initSync as initChat } from "../app/runtime/ams-chat-v2.js";

initChat({module:await readFile(new URL("../app/runtime/ams-chat-v2_bg.wasm",import.meta.url))});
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

test("existing browser device IDs keep their display suffix", () => {
  const suffix = createHash("sha256").update(alice.id).digest("hex").slice(0, 5).toUpperCase();
  assert.equal(mesh_display_id(alice.id), alice.id + "-" + suffix);
});

function pair(t, server = bob) {
  const client = new BrowserTls(alice.pkcs8.slice(), bob.id, true);
  const host = new BrowserTls(server.pkcs8.slice(), alice.id, false);
  t.after(() => { client.free(); host.free(); });
  assert.equal(client.ready(), false);
  assert.equal(host.open(client.flight()), undefined);
  assert.equal(host.ready(), false);
  return { client, host };
}

test("browser UI, peer profile and website agree on the AMS release", async () => {
  const encoded = browser_profile(alice.id, "Browser", 1, Date.now(), JSON.stringify({capabilities: [], claimable: false}));
  const profile = JSON.parse(encoded);
  assert.equal(profile.version, "0.6.34");
  const history = JSON.parse(await readFile(new URL("../assets/releases.json", import.meta.url), "utf8"));
  assert.equal(history[0].version, profile.version, "publish the matching AMS release history");
  assert.equal(history.at(-1).version, "0.1.0");
  assert.equal(new Set(history.map(r => r.version)).size, history.length);
  for (const [i, release] of history.entries()) {
    assert.match(release.date, /^\d{4}-\d{2}-\d{2}$/);
    if (i) assert.ok(history[i - 1].date >= release.date);
    assert.ok(release.items.every(item => item.title && item.detail));
  }
  // Follow the imports in the shipped app so a stale chunk cannot satisfy this check.
  const runtime = new URL("../app/runtime/", import.meta.url);
  const app = await readFile(new URL("ams-app.js", runtime), "utf8");
  const chunk = app.match(/from\s*["']\.\/(index-[\w-]+\.js)["']/);
  assert.ok(chunk, "missing browser UI module");
  const entry = new URL(chunk[1], runtime);
  const ui = await import(entry.href);
  assert.ok(Object.values(ui).includes(profile.version), "UI must export the advertised version");
  const homepage = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const launch = await readFile(new URL("../app/index.html", import.meta.url), "utf8");
  const build = launch.match(/<meta name="ams-build" content="([^"]+)">/)?.[1];
  assert.ok(build?.startsWith(profile.version + "+"), "unexpected browser release");
  assert.match(build.split("+")[1], /^[0-9a-f]{16}$/);
  const loader = await readFile(new URL("../assets/browser-app.js", import.meta.url), "utf8");
  assert.ok(loader.includes(`dataset.amsBuild = "${build}"`));
  for (const [source, asset] of [
    [launch, "assets/browser-app.js"], [loader, "app/runtime/ams-app.js"], [loader, "app/runtime/ams-app.css"],
  ]) {
    assert.ok(source.includes(`${asset}?build=${build}"`), `${asset} must load the advertised build`);
  }
  const mesh = "v0.4.15";
  assert.ok(homepage.includes(`New in v${profile.version} `));
  const layers = await readFile(new URL("../layers/index.html", import.meta.url), "utf8");
  assert.ok(layers.includes(`/blob/${mesh}/crates/myownmesh-protocol/src/hybrid.rs`));
  const chat = await readFile(new URL("../features/chat/index.html", import.meta.url), "utf8");
  assert.ok(chat.includes("/blob/v" + profile.version + "/docs/CHAT.md"));
  const networking = await readFile(new URL("../features/private-networking/index.html", import.meta.url), "utf8");
  assert.ok(networking.includes("/blob/v" + profile.version + "/docs/external-managers.md"));
  assert.ok(profile.features.includes("chat-v2"));
  assert.equal(browser_chat_channel(), "allmystuff/chat/v2");
});

test("the offline app includes the gallery and every example feed scene", async () => {
  const worker = await readFile(new URL("../app/notifications-sw.js", import.meta.url), "utf8");
  const files = JSON.parse(worker.match(/const files = (\[.*\]);/)?.[1] || "[]");
  assert.ok(files.includes("/app/runtime/wallpapers/beacon.mp4"));
  for (const file of files) {
    const asset = new URL(".." + (file === "/app/" ? "/app/index.html" : file), import.meta.url);
    assert.ok((await readFile(asset)).length > 0, file);
  }
  for (const name of ["calendar", "rotate"]) {
    const feed = JSON.parse(await readFile(new URL("../wallpapers/" + name + ".json", import.meta.url), "utf8"));
    assert.equal(feed.kind, "ams.wallpaper/v1");
    assert.equal(feed.mode, name);
    assert.ok(feed.items.length > 0);
    for (const { preset } of feed.items) {
      if (["Default", "Aurora", "Sunset", "Lagoon", "Iris", "Midnight"].includes(preset)) continue;
      const slug = preset.replace(/ Live$/, "").toLowerCase().replaceAll(" ", "-");
      const base = "/app/runtime/wallpapers/" + slug;
      assert.ok(files.includes(base + ".webp"), preset);
      if (preset.endsWith(" Live")) assert.ok(files.includes(base + ".mp4"), preset);
    }
  }
});

// Use the same prepared WASM change and Web Crypto signatures as AMS fleet-signing.ts.
async function signFleetChange(key, change) {
  if (!change) return undefined;
  const sign = async (payload) =>
    new Uint8Array(await crypto.subtle.sign("Ed25519", key, payload));
  let signatures;
  try {
    const witness = change.witness_payload();
    signatures = await Promise.all([sign(change.payload()), witness ? sign(witness) : new Uint8Array()]);
  } catch (error) {
    change.free();
    throw error;
  }
  return change.commit(...signatures);
}

async function signedFleet() {
  const key = await crypto.subtle.importKey("pkcs8", alice.pkcs8, "Ed25519", false, ["sign"]);
  const secret = "ab".repeat(32);
  const network = browser_fleet_network(secret);
  let at = 100;
  const change = async (previous, action, target = "", now = at++) => {
    const result = await signFleetChange(key, browser_fleet_prepare(network, alice.id,
      previous && JSON.stringify(previous), action, target, now));
    assert.ok(result, "Could not sign " + action);
    return JSON.parse(result).proof;
  };
  const genesis = await change(undefined, "found");
  const first = await change(genesis, "admit", bob.id);
  const second = await change(first, "admit", other.id);
  return { secret, network, first, second, change };
}

test("an unseen removal wins until an explicit re-admission, including after a legacy echo", async () => {
  const { network, first, change } = await signedFleet();
  const removed = await change(first, "remove", bob.id, 110);
  const stale = await change({ ...first, member_log: [] }, "admit", bob.id, 130);
  const merge = (a, b) => JSON.parse(browser_verify_fleet(network, alice.id, JSON.stringify(a), JSON.stringify(b)));
  const joined = merge(stale, removed);
  assert.deepEqual(joined, merge(removed, stale));
  assert.deepEqual(joined.removed, [bob.id]);
  const readmitted = await change(joined.proof, "admit", bob.id, 140);
  const legacy = structuredClone(removed);
  for (const item of legacy.member_log) delete item.witness;
  assert.deepEqual(merge(readmitted, legacy).proof, readmitted);
  assert.equal(merge(legacy, readmitted).roles[bob.id], "member");
});

test("stored and incoming member records need a valid witness when supplied", async () => {
  const { first, network } = await signedFleet();
  const bad = structuredClone(first);
  bad.member_log[0].at += 1;
  const verify = (a, b) => JSON.parse(browser_verify_fleet(network, alice.id, JSON.stringify(a), JSON.stringify(b)));
  assert.deepEqual(verify(bad, bad).proof.member_log, []);
  assert.deepEqual(verify(bad, first).proof, first);
  assert.deepEqual(verify(first, bad).proof, first);
  const future = structuredClone(first);
  delete future.member_log[0].witness;
  future.member_log[0].at = Math.floor(Date.now() / 1000) + 3600;
  assert.deepEqual(verify(future, first).proof, first);
});

test("an immediate removal and re-admission converge across stale fleet snapshots", async () => {
  const { network, first, change } = await signedFleet();
  const at = first.member_log[0].at;
  const removed = await change(first, "remove", bob.id, at);
  const rejoined = await change(removed, "admit", bob.id, at - 1);
  const merge = (a, b) => JSON.parse(browser_verify_fleet(network, alice.id, JSON.stringify(a), JSON.stringify(b)));
  assert.deepEqual(removed.member_log.map(t => t.at).sort((a, b) => a - b), [at, at + 1]);
  assert.deepEqual(merge(first, removed).removed, [bob.id]);
  assert.deepEqual(merge(removed, first).proof, removed);
  assert.deepEqual(rejoined.member_log.map(t => t.at).sort((a, b) => a - b), [at, at + 1, at + 2]);
  for (const stale of [removed, first]) {
    assert.equal(merge(stale, rejoined).roles[bob.id], "member");
    assert.deepEqual(merge(rejoined, stale).proof, rejoined);
  }
});

function duplicateGrant(proof) {
  return { ...proof, member_log: [...proof.member_log, proof.member_log[0]] };
}

test("a duplicate cannot hide a missing signed grant or eviction at equal log length", async () => {
  const { network, first, second, change } = await signedFleet();
  const removed = await change(second, "remove", other.id);
  const merge = (a, b) => JSON.parse(browser_verify_fleet(network, alice.id, JSON.stringify(a), JSON.stringify(b)));
  for (const [previous, incoming, role] of [[first, second, "member"], [second, removed, undefined]]) {
    const stale = duplicateGrant(previous);
    assert.equal(stale.member_log.length, incoming.member_log.length);
    const repaired = merge(stale, incoming);
    assert.equal(repaired.roles[other.id], role);
    assert.equal(repaired.removed.includes(other.id), role === undefined);
    assert.equal(repaired.roles[bob.id], "member");
    assert.deepEqual(repaired.proof, incoming);
    assert.deepEqual(merge(incoming, stale), repaired);
    assert.deepEqual(merge(repaired.proof, repaired.proof), repaired);
    const local = await change(stale, role === "member" ? "admit" : "remove", other.id);
    assert.equal(local.member_log.length, incoming.member_log.length);
    assert.deepEqual(merge(local, local).roles, repaired.roles);
  }
});

// Persistence and retry behavior are tested with the source in AMS. Verify
// the deployed WASM itself using the same untrusted input as browser startup.
test("the shipped verifier repairs saved membership and rejects tampering", async () => {
  const { network, first } = await signedFleet();
  const verify = proof => {
    const encoded = browser_verify_fleet(network, alice.id, undefined, JSON.stringify(proof));
    return encoded && JSON.parse(encoded);
  };
  const restored = verify(duplicateGrant(first));
  assert.equal(restored.roles[bob.id], "member");
  assert.deepEqual(restored.proof, first);
  assert.deepEqual(verify(restored.proof), restored);

  const invalid = structuredClone(first);
  invalid.member_log[0].variant.target = other.id;
  const filtered = verify(invalid);
  assert.equal(filtered.roles[other.id], undefined);
  assert.deepEqual(filtered.proof.member_log, []);

  const broken = structuredClone(first);
  broken.transitions[0].signatures[0] = "invalid";
  assert.equal(verify(broken), undefined);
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
    let count = 0;
    let received;
    for (let packet = sender.seal(data); packet; packet = sender.flight()) {
      count++;
      assert.ok(packet.length <= 65535);
      assert.deepEqual(packet.slice(0, prefix.length), prefix);
      assert.equal(Buffer.from(packet).includes(data.subarray(0, 128)), false);
      assert.equal(received, undefined);
      received = receiver.open(packet);
    }
    assert.ok(count > 1);
    assert.deepEqual(received, data);
  }
  const altered = client.seal(data.subarray(0, 128));
  altered[altered.length - 1] ^= 1;
  assert.throws(() => host.open(altered));
});

const workerCode = await readFile(new URL("../app/notifications-sw.js", import.meta.url), "utf8");
function worker(windows = [], silent = false, suffix = "", cache) {
  const events = new Map(), banners = [], opened = [];
  const scope = "https://example.org/app/";
  const self = {
    location:{ href:scope + "notifications-sw.js" },
    async skipWaiting() {},
    registration:{ scope:scope + suffix, async showNotification(title,opts) { banners.push({ title,...opts }); } },
    caches:{ open:cache && (async()=>cache), async match(url) { return silent && url === scope + "silent"; } },
    clients:{
      async matchAll() { return windows; },
      async openWindow(url) { opened.push(url); },
    },
    addEventListener(type,handler) { events.set(type,handler); },
  };
  runInNewContext(workerCode,{self,URL,Request,Response});
  async function emit(type,event) {
    let operation;
    events.get(type)({...event,waitUntil(p) { operation=p; }});
    assert.ok(operation,"keep worker alive until the operation completes");
    await operation;
  }
  return {events,banners,opened,emit};
}

test("the offline installer can cache the entire published web build", async () => {
  const saved = new Map();
  const cache = {
    async keys() { return []; },
    async addAll(requests) {
      for (const request of requests) {
        const url = new URL(request.url);
        assert.equal(url.origin, "https://example.org");
        assert.equal(request.credentials, "omit");
        const file = url.pathname === "/app/" ? "/app/index.html" : url.pathname;
        const bytes = await readFile(new URL(".." + file, import.meta.url));
        assert.ok(bytes.length, file);
        saved.set(url.pathname, bytes);
      }
    },
    async match(url) { return new Response(saved.get(new URL(url).pathname)); },
  };
  const {emit,events} = worker([], false, "", cache);
  await emit("install", {});
  for (const file of ["/app/", "/assets/browser-app.js", "/assets/releases.json",
    "/app/runtime/ams-app.js", "/app/runtime/ams-browser-core_bg.wasm", "/app/runtime/ams-chat-v2_bg.wasm"]) {
    assert.ok(saved.has(file), file);
  }
  const link = "https://example.org/app/#library?url=https%3A%2F%2Fallmystuff.works%2Flibraries%2Ffeatured.amslib";
  let page;
  events.get("fetch")({request:{url:link, method:"GET", mode:"navigate", headers:new Headers()},
    respondWith(reply) { page = reply; }});
  assert.ok(page, "a saved Domain Library link opens offline");
  assert.equal(await (await page).text(), saved.get("/app/").toString());
  const asset = "https://example.org/app/runtime/ams-app.js";
  let cached;
  events.get("fetch")({request:new Request(asset), respondWith(reply) { cached = reply; }});
  assert.equal(await (await cached).text(), saved.get("/app/runtime/ams-app.js").toString());
  for (const request of [
    new Request("https://example.org/app/files/private.txt"),
    new Request("https://example.org/download/"),
    new Request("https://other.invalid/app/runtime/ams-app.js"),
    new Request(asset + "?build=another-version"),
    new Request(asset, {cache:"no-store"}),
    new Request(asset, {method:"POST"}),
    new Request(asset, {headers:{Range:"bytes=0-15"}}),
  ]) {
    events.get("fetch")({request, respondWith() { assert.fail("Unexpected interception of " + request.url); }});
  }
});

test("a closed browser gets a generic Chat notification, never peer-controlled content or a link", async () => {
  const {emit,banners,opened} = worker([],true);
  await emit("push",{data:{text:()=>"private message",json:()=>({url:"https://other.invalid/"})}});
  assert.equal(banners.length,1);
  assert.equal(banners[0].title,"AllMyStuff");
  assert.equal(banners[0].silent,true);
  assert.equal(banners[0].tag,"ams-chat");
  assert.equal(banners[0].data.chat,true);
  assert.ok(Number.isSafeInteger(banners[0].data.at));
  assert.ok(!JSON.stringify(banners).includes("private message"));
  let closed=false;
  await emit("notificationclick",{notification:{...banners[0],close(){closed=true;}}});
  assert.equal(closed,true);
  assert.deepEqual(opened,["https://example.org/app/#push-chat"]);
});

test("each backup sender uses the app’s sound setting, notification tag and launch URL", async () => {
  for (const slot of ["push/a/", "push/b/"]) {
    const {emit,events,banners,opened}=worker([],true,slot);
    assert.ok(!events.has("fetch"), "notification-only workers must not intercept requests");
    await emit("push",{});
    assert.equal(banners[0].tag,"ams-chat");
    assert.equal(banners[0].renotify,false);
    assert.equal(banners[0].silent,true);
    assert.equal(banners[0].icon,"https://example.org/app/icon-192.png");
    await emit("notificationclick",{notification:{...banners[0],close(){}}});
    assert.deepEqual(opened,["https://example.org/app/#push-chat"]);
  }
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

test("changes to drafts and read IDs stay within the signed home roster", () => {
  const thread = "fleet:direct";
  const book = JSON.stringify({me:alice.id, name:"Alice", now:12345,
    peers:{[other.id]:{thread:"own",name:"Sibling"}, [bob.id]:{thread,name:"Bob"}}});
  const parse = args => JSON.parse(browser_chat(book,JSON.stringify(args)));
  const line = {id:"b".repeat(32),at:12345,thread,name:"Alice",author:alice.id,text:"draft"};
  const change = {kind:"draft",target:"",line};
  assert.deepEqual(parse({action:"change",change}).recipients,[other.id]);
  for (const kind of ["draft","read","delivered","alias","pin","mute","archive","block","bookmark"]) {
    const target=["read","delivered","bookmark"].includes(kind) ? "a".repeat(32) : "";
    const from = id => parse({action:"change",peer:id,change:{kind,target,line:{...line,author:id,text:"1"}}});
    assert.equal(from(bob.id),null,kind);
    assert.equal(from(other.id).change.kind,kind);
  }
  const wire = {type:"changes",changes:[change]};
  assert.equal(parse({action:"wire",wire}).changes[0].line.text,"draft");
  assert.ok(parse({action:"wire",wire:{...wire,changes:Array(9).fill(change)}}).error);
});

test("handoff instructions are accepted only from a signed original author and stripped before storage", () => {
  const thread = "fleet:direct";
  const peers = {[bob.id]:{name:"Bob",thread}, [other.id]:{name:"Sibling",thread:"own"}};
  const line = {id:"a".repeat(32),at:42,thread,name:"Someone",author:other.id,text:"message",handoff:[bob.id]};
  const receive = (peer,line) => JSON.parse(browser_chat(
    JSON.stringify({me:alice.id,name:"Alice",now:42,peers}),
    JSON.stringify({action:"receive",peer,line})));
  const copy=receive(other.id,line);
  assert.deepEqual(copy.helpers,[bob.id]);
  assert.equal(copy.line.handoff,undefined);
  assert.deepEqual(receive(bob.id,{...line,author:bob.id}).helpers,[]);
  assert.equal(receive(bob.id,line),null);
  peers[other.id].thread=thread;
  assert.equal(receive(bob.id,line).line.author,other.id);
  assert.equal(receive(bob.id,{...line,withdrawn:"c".repeat(32)}),null);
  delete peers[other.id];
  assert.equal(receive(bob.id,line),null);
});

test("attachment metadata and replies round trip, but unsafe paths and mismatched withdrawals fail", () => {
  const thread="own",id="a".repeat(32),reply="b".repeat(32);
  const book=JSON.stringify({me:alice.id,name:"Alice",now:11,peers:{[other.id]:{thread,name:"Sibling"}}});
  const file={name:"report.txt",size:4,sha256:"1".repeat(64)};
  const send=(attachment,extra={})=>JSON.parse(browser_chat(book,JSON.stringify({
    action:"send",thread,nonce:id,text:"Report",reply,attachment,...extra})));
  const {line}=send(file);
  assert.deepEqual(line.attachment,file);
  assert.equal(line.reply,reply);
  for (const name of ["../file", "folder\\file", "NUL", "unsafe:stream", "file."]) {
    assert.ok(send({...file,name}).error);
  }
  assert.ok(send({...file,preview:"unsafe"}).error);
  assert.ok(send({...file,sha256:"short"}).error);
  assert.ok(send(file,{withdrawn:reply}).error);
});

// The exact JS and WASM modules served by Pages must interoperate, including
// serialization of signed fields retained in the browser's delivery queue.
function chatPair() {
  const left = new ChatDevice(alice.id, crypto.getRandomValues(new Uint8Array(64)));
  const right = new ChatDevice(bob.id, crypto.getRandomValues(new Uint8Array(64)));
  const key = device => JSON.stringify(JSON.parse(device.hello(false)).public);
  left.pin(bob.id, left.authenticate(bob.id,right.hello(false)));
  right.pin(alice.id, right.authenticate(alice.id,left.hello(true)));
  const book = (me, peer) => JSON.stringify({me, peers:{[peer]:{thread:"fleet:direct",name:"Peer"}}});
  return {left,right,key,a:book(alice.id,bob.id),b:book(bob.id,alice.id)};
}

test("Chat locks keys and binds ciphertext to sender, recipient and network", () => {
  const {left,right,key} = chatPair();
  const replace = new ChatDevice(bob.id, crypto.getRandomValues(new Uint8Array(64)));
  try {
    assert.throws(()=>left.pin(bob.id,key(replace)));
    const intro=JSON.parse(right.hello(false));
    assert.throws(()=>left.authenticate(other.id,JSON.stringify(intro)));
    assert.throws(()=>left.authenticate(bob.id,JSON.stringify({...intro,proof:""})));
    const code=(d,me,peer)=>d.line("compare_keys",JSON.stringify({me,peers:{[peer]:{thread:"own"}}}),JSON.stringify({device:peer}));
    assert.equal(code(left,alice.id,bob.id),code(right,bob.id,alice.id));
    const wire = JSON.stringify({type:"push",request:"pair privately",action:"prepare"});
    assert.throws(()=>left.seal(other.id,"home",wire));
    const frame = left.seal(bob.id,"home",wire);
    assert.equal(JSON.parse(frame).type,"sealed_v2");
    assert.ok(!frame.includes("pair privately"));
    assert.deepEqual(JSON.parse(right.open(alice.id,"home",frame)),JSON.parse(wire));
    assert.throws(()=>right.open(alice.id,"other",frame));
    assert.throws(()=>right.open(other.id,"home",frame));
    assert.throws(()=>right.open(alice.id,"home",wire));
    for(const field of ["enc","body","signature"]) {
      const broken=JSON.parse(frame);
      broken[field]=(broken[field][0]==="A"?"B":"A")+broken[field].slice(1);
      assert.throws(()=>right.open(alice.id,"home",JSON.stringify(broken)));
    }
  } finally { left.free();right.free();replace.free(); }
});

test("signed messages keep their author through handoff and bind edits to their target", () => {
  const {left,right,a,b}=chatPair();
  try {
    const message = {author:alice.id,id:"1".repeat(32),thread:"fleet:direct",
      name:"Original",text:"Good morning",at:12345};
    const sign = (line,context="")=>JSON.parse(left.line("sign",a,JSON.stringify({line,context})));
    const valid = (line,context="")=>right.line("verify",b,JSON.stringify({peer:alice.id,line,context}))==="true";
    const line = sign(message);
    assert.ok(valid({...line,handoff:[bob.id]}));
    assert.equal(Object.hasOwn(line,"target"),false);
    const book=JSON.stringify({me:alice.id,name:"Alice",now:12345,
      peers:{[bob.id]:{thread:"fleet:direct",name:"Bob"},[other.id]:{thread:"fleet:direct",name:"Studio"}}});
    const legacy={...message,target:bob.id};
    const history=JSON.parse(browser_chat(book,JSON.stringify({action:"history",line:legacy})));
    assert.equal(history.line.text,message.text);
    assert.equal(Object.hasOwn(history.line,"target"),false);
    const sent=JSON.parse(browser_chat(book,JSON.stringify({action:"send",thread:message.thread,target:bob.id,
      nonce:message.id,text:message.text})));
    assert.equal(Object.hasOwn(sent.line,"target"),false);
    assert.deepEqual(new Set(sent.recipients),new Set([bob.id,other.id]));
    assert.ok(!valid({...line,text:"altered"}));
    assert.ok(!valid({...line,name:"different"}));
    assert.ok(!valid(message));
    const edit = sign(message,"edit:"+message.id);
    assert.ok(valid(edit,"edit:"+message.id));
    assert.ok(!valid(edit,"delete:"+message.id));
    const change={kind:"edit",target:message.id,line:edit,revision:line.signature};
    const payload=JSON.parse(browser_chat(JSON.stringify({...JSON.parse(a),name:"Alice",now:12345}),
      JSON.stringify({action:"wire",wire:{type:"changes",changes:[change]}})));
    assert.equal(payload.changes[0].revision,line.signature);
    assert.ok(!valid(edit,"edit:"+"2".repeat(32)));
    assert.throws(()=>sign({...message,author:bob.id}));
    const card={kind:"device",device:alice.id,item:"",title:"This device"};
    assert.ok(valid(sign({...message,card})));
    assert.throws(()=>sign({...message,card:{...card,device:bob.id}}));
  } finally { left.free();right.free(); }
});

test("group revisions require the owner, resist rollback and deliver removal notices", () => {
  const {left,right,a,b}=chatPair();
  try {
    const first = {id:"1".repeat(32),name:"Alice",author:alice.id,
      thread:"group:"+alice.id+":"+"1".repeat(32),at:10,text:"Hello",
      group:{host:alice.id,title:"Project",members:[alice.id,bob.id]}};
    const intro=JSON.parse(left.line("sign",a,JSON.stringify({line:first,issue:true})));
    const valid=(line,known)=>right.line("verify",b,JSON.stringify({line,known,peer:alice.id}))==="true";
    assert.ok(valid(intro));
    const manage={thread:first.thread,nonce:"2".repeat(32),now:20,name:"Alice",known:intro.group,operation:"rename",title:"Build"};
    assert.throws(()=>right.line("group",b,JSON.stringify(manage)));
    const next=JSON.parse(left.line("group",a,JSON.stringify(manage)));
    assert.ok(valid(next,intro.group));
    const transfer=JSON.parse(left.line("group",a,JSON.stringify({...manage,known:next.group,
      operation:"transfer",device:bob.id,nonce:"4".repeat(32)})));
    assert.ok(valid(transfer,next.group));
    assert.ok(valid(transfer));
    assert.throws(()=>left.line("group",a,JSON.stringify({...manage,known:transfer.group})));
    const successor=JSON.parse(right.line("group",b,JSON.stringify({...manage,known:transfer.group,
      name:"Bob",title:"New owner",nonce:"5".repeat(32)})));
    assert.equal(left.line("verify",a,JSON.stringify({line:successor,peer:bob.id,known:transfer.group})),"true");
    assert.ok(!valid(intro,next.group));
    const removed=JSON.parse(left.line("group",a,JSON.stringify({...manage,known:next.group,
      operation:"remove",device:bob.id,nonce:"3".repeat(32)})));
    assert.ok(valid(removed,next.group));
    const result=JSON.parse(browser_chat(JSON.stringify({...JSON.parse(a),name:"Alice",now:30}),
      JSON.stringify({action:"pending",line:removed})));
    assert.deepEqual(result.recipients,[bob.id]);
  } finally { left.free();right.free(); }
});

test("push wakes open apps without a click, and backup senders share one audible alert",async()=>{
  const messages=[],state=new Map();
  const cache={async match(key){return state.get(key)?.clone()},async put(key,value){state.set(key,value)}};
  const windows=["https://elsewhere.example/app/", "https://example.org/", "https://example.org/app/", "https://example.org/app/index.html"]
    .map(url=>({url,postMessage(data){messages.push([url,data.type])}}));
  const a=worker(windows,false,"push/a/",cache), b=worker(windows,false,"push/b/",cache);
  await a.emit("push",{});
  assert.deepEqual(messages,[
    ["https://example.org/app/","ams-chat-wake"],
    ["https://example.org/app/index.html","ams-chat-wake"],
  ]);
  assert.equal(a.opened.length,0);
  await b.emit("push",{});
  assert.equal(!!a.banners[0].silent,false);
  assert.equal(b.banners[0].silent,true);
  assert.equal(b.banners[0].tag,a.banners[0].tag);
});

test("call offers are bound to the authenticated sender, room and viewer", t => {
  const caller = new BrowserRouteSession(alice.id);
  const viewer = new BrowserRouteSession(bob.id);
  t.after(() => { caller.free(); viewer.free(); });
  const room = "room:" + alice.id + ":test";
  const mic = alice.id + ":call-mic";
  const sink = bob.id + ":audio-out";
  assert.equal(caller.offer_call(bob.id, room, mic, other.id + ":audio-out", false), undefined);
  assert.equal(caller.offer_call(bob.id, room, alice.id + ":files", sink, false), undefined);
  const offer = caller.offer_call(bob.id, room, mic, sink, false);
  const { route } = JSON.parse(offer);
  assert.equal(viewer.accept_call(other.id, room, offer), undefined);
  assert.equal(viewer.accept_call(alice.id, room + "2", offer), undefined);
  assert.equal(viewer.accept_call(alice.id, room, offer.replaceAll(sink, bob.id + ":call-mic")), undefined);
  const samples = new Int16Array([5, -16, 20]);
  assert.equal(caller.call_audio(route.id, 1, 24000, samples), undefined);
  const accept = viewer.accept_call(alice.id, room, offer);
  assert.equal(caller.receive_control(other.id, accept), undefined);
  caller.receive_control(bob.id, accept);
  const frame = caller.call_audio(route.id, 2, 24000, samples);
  assert.equal(viewer.audio(other.id, frame), undefined);
  assert.deepEqual(viewer.audio(alice.id, frame).samples(), samples);
  viewer.receive_control(alice.id, caller.teardown(route.id));
  assert.equal(viewer.audio(alice.id, frame), undefined);
  assert.equal(caller.call_audio(route.id, 3, 24000, samples), undefined);
});

test("Chat negotiates H.264 and Opus with desktop endpoints in both directions", t => {
  const web = new BrowserRouteSession(alice.id);
  const desktop = new BrowserRouteSession(bob.id);
  t.after(() => { web.free(); desktop.free(); });
  const room = "room:" + alice.id + ":codecs";
  for (const [source, sink, field, codec] of [
    ["camera", "video-in", "video", "h264"],
    ["mic", "audio-out", "audio", "opus"],
  ]) {
    const send = web.offer_call(bob.id, room, alice.id + ":call-" + source, bob.id + ":" + sink, true);
    assert.deepEqual(JSON.parse(send)[field], [codec]);
    const accept = desktop.accept_call(alice.id, room, send);
    assert.equal(JSON.parse(accept).kind, "accept");
    web.receive_control(bob.id, accept);

    // Desktop publishes a scanned device ID, unlike the web call source.
    const receive = desktop.offer_call(alice.id, room, bob.id + ":call-" + source, alice.id + ":" + sink, true)
      .replaceAll(bob.id + ":call-" + source, bob.id + ":" + source + ":device-1");
    assert.deepEqual(JSON.parse(receive)[field], [codec]);
    assert.equal(JSON.parse(web.accept_call(bob.id, room, receive)).kind, "accept");
  }
});

test("camera and screen offers use different routes and reassemble channel frames", t => {
  const sender = new BrowserRouteSession(alice.id);
  const receiver = new BrowserRouteSession(bob.id);
  t.after(() => { sender.free(); receiver.free(); });
  const room = "room:" + alice.id + ":test";
  const legs = [["camera", "video-in"], ["screen", "display-in"]].map(([kind, sink]) => {
    const offer = sender.offer_call(bob.id, room, alice.id + ":call-" + kind, bob.id + ":" + sink, false);
    sender.receive_control(bob.id, receiver.accept_call(alice.id, room, offer));
    return JSON.parse(offer).route.id;
  });
  assert.notEqual(legs[0], legs[1]);
  const bytes = new Uint8Array(53_000).fill(101);
  const packets = legs.map(id => JSON.parse(sender.call_video(id, 1, 640, 480, bytes)));
  for (const parts of packets) {
    assert.equal(parts.length, 2);
    assert.equal(receiver.video(alice.id, JSON.stringify(parts[0])), undefined);
  }
  for (const parts of packets) {
    const f = receiver.video(alice.id, JSON.stringify(parts[1]));
    assert.equal(f.width(), 640);
    assert.deepEqual(f.jpeg(), bytes);
  }
});

const sitePage = async path => (await readFile(new URL("../" + path + "index.html", import.meta.url), "utf8")).replaceAll("&amp;", "&");

test("Pairing and PIN guides provide distinct labeled paths with matching instructions", async () => {
  const css = await readFile(new URL("../assets/guide-steps.css", import.meta.url), "utf8");
  for (const [path, paths] of [
    ["private-networking", ["phone", "pc"]],
    ["security", ["fleet", "owner", "manager"]],
  ]) {
    const page = await sitePage("features/" + path + "/");
    const choices = [...page.matchAll(/<input type="radio" name="([^"]+)" value="([^"]+)" aria-controls="([^"]+)"( checked)?>/g)];
    assert.deepEqual(choices.map(m => m[2]), paths);
    assert.equal(new Set(choices.map(m => m[1])).size, 1);
    assert.deepEqual(choices.filter(m => m[4]).map(m => m[2]), [paths[0]]);
    for (const [, , choice, target] of choices) {
      assert.ok(page.includes('id="' + target + '"'));
      assert.ok(css.includes("." + choice + ":has(input:not(:checked)) ~ #" + target));
    }
  }
});

test("The Agents guide uses the same requests as Home and Apps has a return link", async () => {
  const agents = await sitePage("features/agents/");
  const home = await sitePage("");
  const panel = html => html.split('id="agent-skill"')[1].split("</section>")[0];
  const examples = html => [...panel(html).matchAll(/data-request="([^"]+)"/g)].map(m => m[1]);
  assert.ok(examples(agents).length > 0);
  assert.deepEqual(examples(agents), examples(home));
  for (const page of [home, agents]) {
    const route = page.split("<!-- agent-route:start -->")[1].split("<!-- agent-route:end -->")[0];
    assert.match(route, /latest video[\s\S]*Studio PC[\s\S]*Your agent[\s\S]*Laptop[\s\S]*\.mp4[\s\S]*Copied to Downloads/);
    const setup = panel(page).split("<details")[0];
    assert.match(setup, /data-copy="agent-prompt"[^>]*>Copy setup prompt/);
    assert.match(setup, /href="codex:\/\/new\?prompt=/);
    const generic = panel(page).match(/<pre id="agent-prompt"[^>]*>([^<]+)<\/pre>/)[1];
    assert.match(generic, /https:\/\/allmystuff\.works\/SKILL\.md/);
    assert.doesNotMatch(generic, /Codex/i);
  }
  assert.equal((agents.match(/id="feature-request"/g) || []).length, 1);
  assert.ok(panel(agents).includes('data-copy="feature-request"'));
  assert.match(await sitePage("features/apps/"), /class="all-apps" href="#browse"[^>]*>← All Apps<\/a>/);
});

test("Sunwake uses the Domain Library, with browser access by explicit choice only", async () => {
  const root = "https://allmystuff.works/libraries/featured.amslib";
  const home = await sitePage("");
  assert.equal((home.match(/class="computer" href="download\/"/g) || []).length, 2);
  assert.equal((home.match(/class="mobile" href="app\/"/g) || []).length, 2);
  const pages = [home, await sitePage("features/apps/"), await sitePage("features/apps/sunwake/")];
  for (const [i, html] of pages.entries()) {
    assert.doesNotMatch(html, /mrjeeves\/Sunwake|sunwake-flight|sunwake\.js|library-links\.js|href="[^"]*\.(?:amsapp|amslib)" download|Play in browser/i);
    assert.match(html, /class="[^"]*nav-install" href="(?:\.\.\/)*download\/"/);
    assert.match(html, /<strong>Desktop or laptop<\/strong>/);
    assert.match(html, /<strong>Phone or tablet<\/strong>/);
    const params = new URLSearchParams({url:root});
    if (i !== 1) { params.set("path", "games"); params.set("app", "games.sunwake"); }
    const links = [...html.matchAll(/href="(ams:\/\/library\/add\?|\/app\/#library\?)([^"]+)"/g)];
    assert.deepEqual(links.map(m => m[1]+m[2]), ["ams://library/add?"+params, "/app/#library?"+params]);
    const choices = html.slice(html.lastIndexOf('<div class="device-choices"',links[0].index),links[1].index);
    assert.match(choices,/class="computer"/);
    assert.match(choices,/class="mobile"/);
    assert.doesNotMatch(choices,/<details/);
  }
  const prompt = html => html.match(/<blockquote id="sunwake-request"[^>]*>([\s\S]*?)<\/blockquote>/)[1];
  assert.doesNotMatch(home, /id="sunwake-request"/);
  assert.match(home, /href="features\/apps\/sunwake\/#sunwake-request"/);
  assert.ok(prompt(pages[2]).replace("<wbr>", "").includes(root));
  assert.match(prompt(pages[2]),/Keep my saves/);
});

test("Codex opens the same editable request shown below each choice", async () => {
  const script = await readFile(new URL("../assets/skill.js", import.meta.url), "utf8");
  const choice = new EventTarget();
  choice.dataset = {request: "Second task & checks?"};
  choice.setAttribute = () => {};
  const request = {id:"first-request",textContent:"First task"};
  const draft = {}, setup = {dataset:{source:"install-prompt"}};
  const panel = {
    querySelector(selector) {
      if (selector === "blockquote") return request;
      if (selector.startsWith("[data-draft]")) return draft;
      if (selector.startsWith(".request-choices")) return {querySelectorAll:()=>[choice]};
      return {};
    },
    querySelectorAll: selector => selector.includes("[data-source]") ? [setup] : [],
  };
  runInNewContext(script,{clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[panel],getElementById:id=>({textContent:id+" text"})}});
  assert.equal(draft.href,"codex://new?prompt=First%20task");
  assert.equal(setup.href,"codex://new?prompt=install-prompt%20text");
  choice.dispatchEvent(new Event("click"));
  assert.equal(new URL(draft.href).searchParams.get("prompt"), choice.dataset.request);
  assert.equal(draft.hidden,false);
});

test("Apps and Docs agree on guide search terms and all screenshot targets", async () => {
  const apps = await sitePage("features/apps/"), docs = await sitePage("docs/");
  const appTerms = [...apps.matchAll(/<li data-keywords="([^"]*)"/g)].map(m=>m[1]);
  const docTerms = [...docs.matchAll(/<li id="([^"]+)" data-keywords="([^"]*)"/g)].filter(m=>m[1]!=="linux").map(m=>m[2]);
  assert.ok(appTerms.length >= 16);
  assert.deepEqual(appTerms,docTerms);
  assert.ok((apps.match(/data-preview="/g) || []).length >= 12);
});

test("App Library is the single destination for included tools and installable apps", async () => {
  const library = await sitePage("library/");
  for (const path of ["", "features/apps/", "features/files/", "docs/", "library/", "library/home.docs/"]) {
    const page = await sitePage(path);
    const nav = page.split('<div class="site-links">')[1].split("</div>")[0];
    assert.equal((nav.match(/>App Library<\/a>/g) ?? []).length, 1, path);
    assert.match(nav, /href="(?:\.\.\/)*library\/"[^>]*>App Library<\/a>/);
    assert.doesNotMatch(nav, />(Apps|Library)<\/a>/);
  }
  const map = JSON.parse(await readFile(new URL("./feature_map.json", import.meta.url)));
  const tools = map.flatMap(group => Object.entries(group.entries))
    .filter(([, entry]) => !entry.href).map(([id]) => id);
  assert.deepEqual([...library.matchAll(/class="builtin" href="\.\.\/features\/([\w-]+)\/"/g)]
    .map(m => m[1]).sort(), tools.sort());
  assert.match(library, /data-filter="built-in"/);
  assert.match(library, /href="\.\.\/features\/apps\/#create"/);
  assert.ok((await sitePage("library/home.docs/")).includes("‹ App Library"));
});

test("Domain Library Online matches the signed pages, packages, icons and both AMS links",async()=>{
  const {createPublicKey,verify,createHash}=await import("node:crypto");
  const dir=new URL("../libraries/",import.meta.url);
  const rootURL="https://allmystuff.works/libraries/featured.amslib";
  const key="zhn6q9OU8vkpnFupYC86MZHQg1Z4Ij1E1IK5-q_g0Ag";
  function page(bytes){
    const end=bytes.indexOf(10),header=JSON.parse(bytes.subarray(0,end)),body=bytes.subarray(end+1);
    assert.equal(header.format,"ams.library/v1");assert.equal(header.key,key);
    const pub=createPublicKey({key:{kty:"OKP",crv:"Ed25519",x:key},format:"jwk"});
    assert.ok(verify(null,Buffer.concat([Buffer.from(header.format+"\n"),body]),pub,Buffer.from(header.signature,"base64url")));
    const p=JSON.parse(body);
    assert.equal(p.url,rootURL);assert.equal(p.id,"featured");assert.ok(Date.parse(p.expires)>Date.now());
    return p;
  }
  async function checked(f, suffix){
    assert.match(f.sha256,/^[0-9a-f]{64}$/);
    assert.equal(f.href,"./"+f.sha256+suffix);
    const bytes=await readFile(new URL(f.href,dir));
    assert.equal(bytes.length,f.bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"),f.sha256);
    return bytes;
  }
  const root=page(await readFile(new URL("featured.amslib",dir)));
  const recipe=JSON.parse(await readFile(new URL("featured.json",import.meta.url),"utf8"));
  assert.equal(root.revision,recipe.revision);
  assert.equal(root.expires,recipe.expires);
  assert.equal(root.title,recipe.title);
  const online=await sitePage("library/");
  const galleries=JSON.parse(await readFile(new URL("screens/index.json",dir),"utf8"));
  assert.doesNotMatch(online,/href="[^"]*\.(amsapp|amslib)" download|browser-app\.js|ams-app\.js/);
  assert.match(online,/App Library → Add library/);
  assert.ok((await sitePage("")).includes('href="library/games.sunwake/"'));
  assert.ok((await sitePage("features/apps/")).includes('href="../../library/"'));
  const expected=new Map();
  const queries=[new URLSearchParams({url:rootURL}).toString()];
  async function checkApp(item,path) {
    const [,mapHash]=item.package.href.match(/\.([0-9a-f]{64})\.amsapp$/) ?? [];
    const bytes=await checked(item.package,mapHash ? "."+mapHash+".amsapp" : ".amsapp");
    if(bytes.length>=1024*1024)assert.ok(mapHash,item.name+" needs a transfer map");
    if(mapHash){
      const map=await readFile(new URL(mapHash+".blocks.json",dir));
      assert.equal(createHash("sha256").update(map).digest("hex"),mapHash);
      let offset=0;
      for(const [size,hash] of JSON.parse(map)){
        assert.ok(Number.isSafeInteger(size) && size>0 && offset+size<=bytes.length);
        assert.equal(createHash("sha256").update(bytes.subarray(offset,offset+size)).digest("hex"),hash);
        offset+=size;
      }
      assert.equal(offset,bytes.length);
    }
    assert.equal(bytes.subarray(0,8).toString(),"AMSAPP2\n");
    const manifest=JSON.parse(bytes.subarray(8,bytes.indexOf(10,8)));
    assert.equal(manifest.visibility,"public");assert.equal(item.visibility,"public");
    assert.equal(manifest.version,item.version);assert.equal(manifest.id,item.id);
    if(expected.has(item.id)){
      assert.deepEqual(expected.get(item.id).item.package,item.package);
      return;
    }
    const query=new URLSearchParams({url:rootURL});
    if(path.length)query.set("path",path.join("/"));
    query.set("app",item.id);
    queries.push(query.toString());
    expected.set(item.id,{item,manifest,query,mapHash});
    const card=online.split('id="app-'+item.id+'"')[1]?.split("</article>")[0];
    assert.ok(card?.includes('v'+item.version+" · "),item.name);
    assert.ok(card.includes("ams://library/add?"+query+'"') && card.includes("/app/#library?"+query+'"'));
    assert.ok(card.includes("data-copy-link"));
    assert.ok(card.includes('href="./'+item.id+'/"'));
    const detail=await sitePage("library/"+item.id+"/");
    const modes=html=>html.match(/<ul class="play-modes" aria-label="Multiplayer">(.*?)<\/ul>/)?.[1]??"";
    const options=modes(card);
    assert.equal(modes(detail),options,item.name);
    assert.equal(card.includes('class="coedit"'),item.tags.includes("Co-Editing"),item.name);
    if (path[0]==="games" && manifest.page?.multiplayer) {
      const limit=manifest.page.players??8;
      assert.ok(options.includes("Live · "+(limit===2?"2":"2–"+limit)+" players"),item.name);
    } else if (!item.tags.includes("Games")) {
      assert.equal(options,"",item.name+" should not label co-editors as players");
    }
    const boardGame=["lettergrove","home.chess","home.checkers"].includes(item.id);
    assert.equal(options.includes("Chat turns"),boardGame,item.name);
    assert.equal(options.includes("Pass & play"),boardGame,item.name);
    assert.ok(detail.includes('href="https://allmystuff.works/library/'+item.id+'/"'));
    assert.ok(detail.includes("ams://library/add?"+query+'"') && detail.includes("/app/#library?"+query+'"'));
    for (const page of [card,detail]) {
      const native=page.split('href="ams://library/add?'+query+'"')[1].split('</a>')[0];
      assert.ok(native.endsWith('Open in AMS'),item.id);
    }
    const gallery=galleries[item.package.sha256];
    assert.ok(gallery?.length>=2,item.name);
    for(const ref of gallery){
      assert.match(ref.href,/^\/(libraries\/screens|assets\/apps\/sunwake)\/[a-z0-9_.-]+\.(png|jpg|webp)$/);
      const shot=await readFile(new URL(".."+ref.href,import.meta.url));
      assert.equal(shot.length,ref.bytes);
      assert.equal(createHash("sha256").update(shot).digest("hex"),ref.sha256);
      assert.ok(detail.includes('src="../..'+ref.href+'"'));
    }
    if(item.icon?.startsWith("data:image/png;base64,")){
      assert.match(item.id,/^[a-z][a-z0-9_.-]{0,79}$/);
      const icon=await readFile(new URL("../assets/library/"+item.id+".png",import.meta.url));
      assert.equal("data:image/png;base64,"+icon.toString("base64"),item.icon);
    }
  }
  async function walk(list,path=[]){
    assert.ok(path.length<=4);
    assert.equal(list.page,path.at(-1)??"root");
    assert.equal(list.revision,root.revision);
    for(const item of list.apps??[])await checkApp(item,path);
    for(const category of list.categories??[]){
      if(category.art){
        const [,suffix]=category.art.href.match(/(\.(?:png|webp|jpe?g))$/i) ?? [];
        assert.ok(suffix);await checked(category.art,suffix);
      }
      await walk(page(await checked(category,".amslib")),[...path,category.id]);
    }
  }
  await walk(root);
  assert.deepEqual([...online.matchAll(/<article [^>]*data-id="([^"]+)"/g)].map(m=>m[1]).sort(),[...expected.keys()].sort());
  for(const prefix of ["ams://library/add?","/app/#library?"]){
    const links=[...online.matchAll(/href="([^"]+)"/g)].map(m=>m[1]).filter(href=>href.startsWith(prefix));
    assert.deepEqual(links.sort(),queries.map(query=>prefix+query).sort());
  }
  const {item:game,manifest:a,query}=expected.get("games.sunwake");
  const site=(await readFile(new URL("../features/apps/sunwake/index.html",import.meta.url),"utf8")).replaceAll("&amp;","&");
  for(const prefix of ["ams://library/add?","/app/#library?"])assert.ok(site.includes(prefix+query));
  const size = (game.package.bytes/1e6).toFixed(1) + " MB";
  const label = "v" + game.version + " · " + size;
  assert.ok((await sitePage("")).split("<!-- sunwake-headline:start -->")[1].split("<!-- sunwake-headline:end -->")[0].includes(size));
  assert.equal(a.page.players,6);
  assert.equal(a.page.dropIn,true);
  assert.ok(site.includes(label));
  assert.ok((await sitePage("features/apps/")).includes(label));
});
