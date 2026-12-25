# allmystuff.works Â· GitHub Pages site

Static hosting for the AllMyStuff browser app and documentation.

## Run the website

Run `just dev` and visit `http://localhost:8000/`. The browser app at
`/app/` uses the same Svelte interface as desktop. The homepage only loads
the website and preview images. The browser stores device data by origin.

## Refresh the browser runtime

The web app also includes [nearby discovery on open](https://github.com/mrjeeves/AllMyStuff/pull/451)
from [108fa469](https://github.com/mrjeeves/AllMyStuff/commit/108fa46927444bfcdc7e2c7a050b1fe07f30e496).
Build `0.6.10+e076365c731135e5` uses the released 0.6.10 browser and Chat
WebAssembly modules. A desktop running 0.6.10 can host the local bridge.

The browser uses [AllMyStuff v0.6.10](https://github.com/mrjeeves/AllMyStuff/tree/v0.6.10)
with [MyOwnMesh v0.4.11](https://github.com/mrjeeves/MyOwnMesh/tree/v0.4.11). It includes [notifications](https://github.com/mrjeeves/AllMyStuff/pull/373),
[Chat attachments, emoji and push delivery](https://github.com/mrjeeves/AllMyStuff/pull/375),
[conversation sync and handoff](https://github.com/mrjeeves/AllMyStuff/pull/376),
[encrypted Chat v2 and resource cards](https://github.com/mrjeeves/AllMyStuff/pull/377),
[Chat delivery recovery](https://github.com/mrjeeves/AllMyStuff/pull/378),
and [phone setup, invitations and Connect Number](https://github.com/mrjeeves/AllMyStuff/pull/380).

[0.6.10](https://github.com/mrjeeves/AllMyStuff/releases/tag/v0.6.10) adds
[mesh invitations and file export](features/chat/), [nearby device discovery](features/private-networking/)
and [offline game pairing and widget previews](features/apps/#whats-new).
Open the web app online once for each browser or installed Home Screen app.
Its service worker caches the public files listed in the tagged build.
Check the installation guide for **Ready offline on this device** before disconnecting.

[0.6.9](https://github.com/mrjeeves/AllMyStuff/releases/tag/v0.6.9) ships
packaged apps with local assets, Home widgets, mobile layout fixes and
a browser viewer that reloads the page on window refresh. The homepage
walkthrough pairs each High Tide screenshot with an editable agent request.
The site publishes the complete tagged browser build and the matching
[AllMyStuff skill](SKILL.md). Local program setup and drive mapping
still require a desktop.

[0.6.7](https://github.com/mrjeeves/AllMyStuff/releases/tag/v0.6.7) adds
[app creation and sharing](features/apps/) from Home and Chat. Each feature
guide has a request you can copy into an agent or open as a draft in Codex.
The request is ordinary text. The visitor reviews it before sending.
Keep each example specific to the guide and its supported permissions.

[0.6.6](https://github.com/mrjeeves/AllMyStuff/releases/tag/v0.6.6) adds
searchable [Sharing maps](features/sharing/). Expand a fleet on a phone
or compare several fleets with Map on a wider screen. Desktop hosts handle
management sessions and retire the permissions they replace.

[0.6.5](https://github.com/mrjeeves/AllMyStuff/releases/tag/v0.6.5) adds
Chat themes, grouped Remote Control cards by default and clearer sharing
choices. On a phone, pull down on a title bar to refresh the web app.

[0.6.4](https://github.com/mrjeeves/AllMyStuff/releases/tag/v0.6.4) includes
the WebKit connection fix, attachment downloads through the devices that
relay fleet chats, and a separate background for each saved layout.
Open **Home menu → Apps** to install, create or share an app. **What’s changed**
appears once after upgrading. Reopen it from **Settings → Updates**.

[0.6.3](https://github.com/mrjeeves/AllMyStuff/releases/tag/v0.6.3) adds
two-finger scrolling while zoomed in Remote control. Update the desktop host
for the typing fix. On the bell, red marks unread notifications and yellow
marks items that need attention.

Home supports saved layouts, a [fleet PIN](features/security/)
and built-in app shortcuts in Chat. Use the menu beside **Add device**
to select a default layout on this device.
Each layout saves its own Quick launch bar. The defaults are Settings, Support,
Files & drives, Remote control and Chat. Devices, Sharing, Performance, Agents
and Security start on Home.
Tools contains Services and Terminal. Review access in **Settings â†’ Apps**.
See the [Apps guide](features/apps/) for icons and changing fleets.
The browser includes the [iPhone Chat fixes](https://github.com/mrjeeves/AllMyStuff/pull/427)
and supports [app invitations with a destination](https://github.com/mrjeeves/AllMyStuff/blob/v0.6.10/docs/APPS.md#share-in-chat).

The browser runs the [shared MyOwnMesh protocol](https://github.com/mrjeeves/AllMyStuff/pull/399)
in WebAssembly. Browser APIs handle WebRTC, storage and device permissions.
An established peer connection can keep working through a signaling outage.
For new connections, browsers can use public relay fallback if the standard
venue is unavailable. Custom venues stay private by default. On a local
network, **Find nearby** uses a running AMS computer at `ams.local`.
Two players with the same game installed can exchange QR codes instead.
That option needs neither internet nor an AMS computer.

[Browser recovery in 0.5.11](https://github.com/mrjeeves/AllMyStuff/pull/407)
keeps the retry history when a connection drops soon after joining. When the
app returns to the foreground, it checks the existing connection and refreshes
presence. Up to eight meshes can share a connection to a compatible venue.
Older venues keep a separate connection for each mesh.

[Remote Control in 0.5.7](https://github.com/mrjeeves/AllMyStuff/pull/388)
reconnects open consoles and popouts when an authorized device returns.
Click the active monitor to retry video, or hover over another monitor for
one second to reveal its Popout icon. The browser can ask for permission to
place the window on another display or require a click to restore fullscreen.

Version 0.5.6 uses the [agent setup prompt](https://github.com/mrjeeves/AllMyStuff/pull/385)
and mirrors [signed membership repair](https://github.com/mrjeeves/MyOwnMesh/pull/146).
The browser verifies saved membership on startup and writes back a repaired
proof only if it changed. A duplicate entry cannot hide a new grant or removal.

In 0.5.5, **Settings â†’ Devices** groups computers by fleet and remembers
names across disconnects. Pending connections stay separate until the signed
roster admits them. Saved names never grant access.

Fleetfiles uses the desktop canvas badges, Details view, Activity button and
Files settings. **Listed** means a fleet computer reported the version during
the last refresh. **Saved list** means the browser has a record of the file.
Neither guarantees an offline copy. Use the desktop app to sync a local folder.

### Build and publish

[AMS 0.5.17](https://github.com/mrjeeves/AllMyStuff/pull/424) groups meshes
by venue in **Networking**. Select venues when joining, then use Sync Lock
to keep matching switches together or unlock one venue to control it separately.
Fleet owners can review changes to Fleet Venues before applying them.
Changing the fleet connection type requires an owner using the desktop app.
On phones, selecting a device in Remote Control, Services, Sharing or Terminal
opens its details directly below the selected row.

[Owners and managers can add devices](https://github.com/mrjeeves/AllMyStuff/pull/406)
from the browser. Members see both options and an explanation of how to request access.
The build keeps [browser updates, mesh recovery and shared Fleet settings](https://github.com/mrjeeves/AllMyStuff/pull/403).
It includes the [Android notification setup fix](https://github.com/mrjeeves/AllMyStuff/pull/395).
Both WebAssembly modules and the UI come from the same build.

In 0.5.16, [Add device](https://github.com/mrjeeves/AllMyStuff/pull/423)
shows live offers and includes mesh setup and remote claim IDs. Fleet settings
start with the device list collapsed. Chat keeps the
[composer above the phone keyboard](https://github.com/mrjeeves/AllMyStuff/pull/420)
and supports [inline video](https://github.com/mrjeeves/AllMyStuff/pull/421)
and a [photo and video gallery](https://github.com/mrjeeves/AllMyStuff/pull/422).

[Chat replies](https://github.com/mrjeeves/AllMyStuff/pull/414) can follow the sender's fleet.
[MyOwnMesh 0.4.8](https://github.com/mrjeeves/MyOwnMesh/pull/153) reduces repeated
discovery replies while keeping new and returning peers visible.

The [0.5.14 setup and control changes](https://github.com/mrjeeves/AllMyStuff/pull/413)
add illustrated **Help & tips**, phone mouse controls and a shared fleet
finder in Chat and Sharing. To preview a device icon, open **Icon and colors**
on its card. Cancel to keep the previous appearance.
[Chat calls](https://github.com/mrjeeves/AllMyStuff/pull/412) now last only for
the session. On startup the app clears the old Rooms directory on this device.
Groups, messages, downloaded files and the browser identity stay in place.

1. Follow the [AMS browser build guide](https://github.com/mrjeeves/AllMyStuff/blob/v0.6.10/gui/BROWSER.md).
   Build and test the selected revision, or download its tested
   `allmystuff-browser` artifact from AMS CI.
2. On a website branch, replace `app/runtime/` in full with
   `gui/dist-browser/app/runtime/`. Copy the remaining output to the
   matching site paths, including the installation shell, notification
   worker, refresh assets and `assets/releases.json`. The public
   [timeline](changelog/) uses that export from the app’s release notes.
   Make corrections in AMS under `gui/changes/` and refresh the export
   with the matching web build. Keep unrelated site files and any newer
   feature screenshots. The artifact has the same directory layout.
3. Check the compiled release against the homepage, Chat guide and
   `scripts/check_browser.mjs`. Run `just build` and
   `node --test scripts/check_browser.mjs` with Node 24. Use `just dev`
   to check `/app/` in a disposable profile. Verify the device ID
   survives a reload and the displayed version matches the release.
4. Open a website PR. Merging it into `main` publishes the checked-in
   files through GitHub Pages. The site does not build or patch AMS.

### Link a phone

On a trusted network with a desktop running AMS, allow local network access
when prompted. Open **Add device** on the owner or manager, then choose
**Make claimable** on the phone during setup. Verify the name, select
**Review** and choose **Claim**. Anyone on that network can claim the
phone during the five-minute offer. For a private code, follow these steps.

1. **PC** â€” Choose **Start a fleet** in AllMyStuff. If you already have a fleet,
   use an owner or manager device and choose **Home â†’ Add device â†’ Phone or tablet**.
   The desktop app and a PC browser can both do this. If the browser starts
   the fleet, clearing its site data removes the owner identity. For alerts
   while the phone app is closed, include a computer running desktop AMS.
2. **Phone** â€” Scan the first square with your Camera app, or visit
   [allmystuff.works/app](https://allmystuff.works/app/). Tap **Add to Home
   Screen**. On Android, open the link in Chrome before installing if you
   want Chat alerts. Samsung Internet can fail to show a notification prompt
   in an installed app. On iPhone leave **Open as Web App** on if shown. Open the
   new AllMyStuff icon, name the phone and tap **Next Â· Link to PC**.
   Linking a tab can leave you without alerts when you close it.
3. **PC** â€” Click **I opened the app**. If prompted, name your computer
   and choose **Show PC code**.
4. **Phone** â€” Tap **Scan PC code** in AllMyStuff, allow the camera and
   scan the new square. Only do this on your own PC.
5. **PC** â€” Type the six digits shown on the phone. Click **Add this phone**.
   This gives your phone access to your devices.
6. **Phone** â€” Your device is linked. For Chat alerts, tap **Turn on
   notifications**, then **Allow**. **Ready for Chat alerts** shows the
   name of a paired PC. Keep that PC awake, online and running AllMyStuff.
   **Settings â†’ Always On** can keep it running after the window closes.

   You can tap **Not now** at any point and keep using your linked phone.
   If youâ€™ve already allowed alerts, pairing can finish in the background.
   Open **Settings â†’ Notifications** to check the sender or try again.

   If Android never asks, check **Android Settings â†’ Apps â†’ AllMyStuff â†’
   Notifications**, then return to the web app. If you switch browsers, the
   new browser needs its own link. Keep the existing one until delivery works.
   To check delivery, close the phone app and have someone send a new Chat
   message while the paired PC is online. The local test button only checks
   whether this browser can display a notification.

Both devices need internet. A call invitation uses the same generic alert
as a Chat message. Open the conversation and tap **Join**, or choose
**Start Call** to invite the people in a conversation. You join muted with
your camera off. Choose **Unmute**, **Camera** or **Share screen** to send
media. Screen sharing appears only in browsers with a display picker.
Minimizing keeps the call active. Choose **Leave** to hang up.

Chat uses H.264 video and Opus audio over the existing WebRTC connection
when both devices support them. Desktop 0.5.5 can send Opus. Older versions can still send PCM
audio. If a compatible track is unavailable or already carries another
source, the call can use MJPEG or PCM over the AMS media channel.

**No camera?** Choose **Use an ID instead** in both apps. Enter the whole
private ID on your PC. If an older app doesnâ€™t have **Phone or tablet**, use
**Settings â†’ Fleet â†’ Claim a remote device â†’ Claim device** and choose
**Allow once and claim** if asked. Keep both codes private. The offer
expires after five minutes. You can start again with **New code**.

**Skipped setup?** Open **Settings â†’ Fleet** on the phone to resume.
The web app gives each browser a device name. Rename it in **This Device**
without changing its ID or grants. Camera frames stay on the phone.
The QR scanner loads on demand. [jsQR license](app/jsQR-LICENSE.txt).

Open **Devices** from the dock. On mobile, pull
down from the top of a task or the device list and release to reload
the web app. This checks for updated app files before reloading. Save any
drafts first. The â†» button checks for app updates, refreshes saved meshes,
restarts connections and rebuilds the device list without reloading the page.
A completed refresh does not mean every peer is online.

On phones, expand the Settings sidebar to see section names. **Fleet** uses
the desktop owner and device list, with browser-specific options for linking
this device. **Updates** shows the version, browser build and last check.
The app also checks on launch and when it returns to the foreground.
Choose **Reload & update** to load the latest build. This ends active
sessions and keeps your identity, meshes, files and notification settings.
Do not clear website data to update the app.

The Home Screen icon opens `/app/` in standalone mode. On iPhone and iPad,
leave **Open as Web App** on for a window without browser tabs. Open the
icon before claiming. The installed app can have its own browser storage
and identity. Installing does not transfer a private key or fleet membership.

In **Devices**, open a device's gear menu to find Files and Support when
available. **Devices** and **Sharing** use the same fleet groups. On 0.4.6
and newer, the fleet ID keeps unrelated fleets with the same name separate
and keeps members together through a rename. The browser remembers up to 256
recent profiles for 30 days to group offline devices. These display details
never grant access.

The browser saves a first claim in one IndexedDB transaction. If a local
rename, removal or leave fails to save, the previous fleet stays in place.
A verified removal from another device takes effect even when storage
is unavailable. Keep the tab open until the storage warning clears so the
browser can finish saving the change.

## Notifications

Choose **Home menu â†’ Add widget â†’ Notifications** to enable notifications or
review delivery. Green means system alerts and Chat are enabled and at
least one paired fleet PC is online. Amber points to a missing step or an
offline sender. Red means system alerts are off or unavailable.

Open **Settings â†’ Notifications** from the bell. Chat and Support activity
can appear in local history, the tab title and the installed app badge.
System banners require your permission. **Only alert in the background**
and **Chat when the app is closed** default to on. Both switches remember
your choice. You can hide message text, silence banners or send a test.
On iPhone or iPad, open the installed Home Screen app before enabling alerts.

Chat marks messages read while you are at the latest message in a visible,
focused conversation and have used the app within 30 seconds. If you step
away, messages stay unread and alerts resume. Reading on another fleet device
marks the matching alerts read here when this app next syncs, even on older
history pages. Support alerts stay separate. A suspended phone may need to
wake before the operating system can clear its Chat notification.

Tap the **bell â†’ Enable notifications** at any time, including after
skipping setup. You can also enable alerts in **This Device â†’ Notification
history**, in **Settings â†’ Notifications**, or after joining a fleet in the
tour. Opening the app never prompts for permission. Without a fleet,
system alerts work while the app is open.

For Chat alerts while the app is closed, join a fleet. Automatic
pairs with compatible computers in your signed fleet while the app is open.
Each gets its own subscription. A paired computer with a pending message
can send the alert even when another computer is offline. Use Always On
to keep AMS running. The browser verifies [sender support](https://github.com/mrjeeves/AllMyStuff/pull/375)
over Chat v2. It cannot check whether the desktop service is installed.

Choose a single computer under **Send from** to restrict delivery, or switch
back to **Automatic**. Existing single-computer choices stay in place.
Turning off **Chat when the app is closed** revokes subscriptions even
if the computers are offline. You can still receive alerts in an open tab.
Multiple senders use the same notification tag so the browser can group
their alerts. Providers may still deliver more than one alert.

The sender waits for normal delivery first. For recent messages queued to
this browser, it can send an empty wake-up through the browserâ€™s push
provider. The provider sees request timing and the senderâ€™s IP address.
An open app requests pending messages on a push, reconnect or return to
the foreground. The app uses a signed Chat introduction with bounded retries,
so it can catch up without sending a message. When closed, the app syncs on
reopening. Push alerts share a 15-second sound cooldown across paired
senders where browser storage is available. Support requests, live Support messages and in-call events
outside that queue need an open app. The worker stays under `/app/` and
has no fetch handler. The site hosts no subscriptions or signing keys.

## Chat and Sharing

**Chat v2.** Chat requires 0.5.3 or later. For delivery recovery, use 0.5.4 or later
on all devices, including your Always On notification sender. Chat waits for an authenticated connection and a signed
key introduction. This browser remembers the first keys for each device
in that workspace. Compare codes under **Details â†’ People** if needed.
An unexpected key change stops delivery. There is no plaintext fallback.

The browser wraps its private Chat seed with a non-exportable Web Crypto
key in IndexedDB. Local history, the search index and attachment copies
remain in the browser profile without desktop database encryption.

Fleet conversations address the entire fleet. **Details** includes People, Media, Files, Links, Resources and Saved.
Owners can update group membership and transfer ownership. A resource
card points to a device or service. Opening it checks existing access.
The browser offers device, screen and Support cards and can browse
authorized folders. Binding a local port still needs desktop AMS.

**Messages.** Use the message menu to reply, react, copy, save, forward,
edit or delete. Search indexes message text and attachment names locally.
Conversation settings, bookmarks, exact read IDs and text drafts sync with
signed siblings. A helper that receives an outstanding delivery from the
original sender can finish it when it has its own verified route. A fleet
copy alone does not count as a destination receipt.

**Photos and files.** On a phone, tap the paperclip in Chat. Choose
**Take photo** to use the camera inside Chat, **Photo library** to add
several pictures, or **Choose files**. Review the attachments, remove any
you don't want, then tap **Send**. The caption goes with the first item.
You can also drop files or paste a screenshot. Open a photo to zoom and
pan, then choose **Fit** to reset the view. The browser
stores outgoing copies in IndexedDB. Keep the sending app open while others
download. The browser has no native Fleetfiles replication or OS trash.
Set a local limit in **Settings â†’ Apps â†’ Chat**. Downloads use the shared file
route with a separate encrypted key for each request. The receiver checks
chunk order, size and SHA-256. Removing
a sent attachment deletes the browser copy and withdraws the offer.
Recipients keep copies already downloaded. Clearing site data also removes
local messages and attachment bodies.

In **Chat**, compatible fleets on a shared mesh appear under **On your meshes**.
Choose **Canâ€™t see a fleet?** in Chat or **Connect a fleet** in Sharing.
Both open **Find a fleet**. Use a shared mesh or enter the other personâ€™s
nine-digit **Connect Number**. For a direct connection, compare codes
before accepting. Grant screen control or file access separately.
The browser can offer selected files read-only while the tab is open.

**Sharing** lets recipients dismiss one resource or all current items from a
fleet. **Dismissed** lets them restore items while the sender still grants
access. These choices sync between verified members of the receiving fleet.
The browser stores them separately from the grants, keyed by resource so
the screen, input, audio and clipboard for a console stay together.

Find conversations under **Chat**. The browser keeps history and pending
deliveries in IndexedDB for the current identity and fleet. Delivery resumes
after reconnecting. Choose **Start Call** in a fleet or group conversation.
Others can use **Join** while the host is present. Use the original conversation
for messages or attachments you want to keep after the call.

## Browser identity and data protection

For connections to compatible peers, the browser uses
[MyOwnMesh v0.4.11 framing](https://github.com/mrjeeves/MyOwnMesh/blob/v0.4.11/crates/myownmesh-protocol/src/hybrid.rs)
and hybrid TLS 1.3 (X25519MLKEM768) for the ordered WebRTC data channel.
The browser reuses the saved Ed25519 identity to authenticate the session.
A peer that advertises hybrid support must supply a valid signed proof.
A failed handshake closes the connection. Older peers without hybrid support
can connect using WebRTCâ€™s existing encryption. Audio and video tracks use
their own DTLS-SRTP keys.

The browser stores its identity, joined mesh addresses, and the last known
verified devices for each mesh in IndexedDB. It reconnects to the last active
mesh when reopened. Leave mesh disconnects and disables automatic reconnect for
that mesh while keeping the saved entry. The graph marks remembered devices
offline until the browser verifies a new connection.

Browser Remote Control uses the desktop Console and the shared Rust
session engine. Share Remote Control with the browser device from the host
using the normal AMS grant. Keyboard and mouse input still require control
permission. The viewer uses the existing MyOwnMesh connection to receive
H.264 video and Opus audio after the host accepts each route. This requires
no local camera or microphone access.

On a phone in **Control** mode, slide one finger on the picture to move the
pointer. Tap **Left** or **Right** to click. To drag, hold **Left** and slide
another finger on the picture. Pinch to zoom. Swipe with two fingers to
scroll even when zoomed in. **Reverse scroll** changes the vertical direction.

On a compatible connection, use the **Video menu** to change mode, frame
rate, resolution, bitrate or codec. Auto prefers WebRTC and retries once
with MJPEG if no picture arrives within five seconds in a visible tab.
The browser uses one video track and one audio track per peer. Additional
sources and devices without a matching track use the existing MJPEG and
PCM channels. Browser screen sharing still uses the browser picker below.

With control permission on a compatible desktop, choose **Open Toolbox**
under **Remote Control**. On a phone, remote tools and dialogs stack in the
same tab. Use **Close** to dismiss the front window and **Back** in Toolbox
to return to the app. During a support session, switch between **Toolbox**
and **Chat** without leaving the session.

To view a claimed desktop browser, leave its AMS tab open and choose the
browser device in **Remote Control** on another device in the same fleet.
In the browser, check the requesting device name, click **Choose what to
share**, then select a surface in the browser picker. The session is
view-only. Select **Stop sharing** to end it. Requests expire after two
minutes and a new connection needs fresh consent. The browser must support
screen capture. Joining a mesh or sharing a folder grants no viewing access.

Terminal uses the same xterm.js workspace and route protocol as the desktop
app. A browser can open or join a shell on an authorized AMS host. The host
runs the shell and enforces the ordinary Terminal permission.

In Support, enter the name you want the customer to see and the number they
read from their desktop app. The browser looks up the device through the
standard Support venue, independently of your selected mesh. After approval,
the existing Support chat opens with a Remote Control button.

To receive support in the browser, open Support to find your number and approve the
request. Chat opens after approval. Share screen opens the browser picker. The
technician can see the surface you choose until you stop sharing or end the
session. Giving a technician keyboard and mouse control requires the desktop app.

The browser Files workspace opens folders shared with the browser identity.
It uses the existing file browser for folder navigation, previews, uploads,
and file operations. The desktop host enforces the folder grant. Downloads
stream to the selected file in browsers with a save-file picker. Other
browsers use a bounded download path for files up to 64 MiB.

On a phone, tap a folder to enter it or a file to preview it. Tap **â€¦**
for available actions. **Up** and **Home** navigate the remote folders.
**Files** closes a preview. **Back** returns to the previous AMS screen.

## Deploy

1. Push the contents of this folder to a GitHub repo (the files, not the folder itself; `index.html` must be at the repo root).
2. Repo â†’ Settings â†’ Pages â†’ Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Done. The site works from any subpath (all asset paths are relative).

Every push to `main` (including a PR merge) triggers the automatic
"pages build and deployment" run. If a deploy dies with GitHub's
transient "Deployment failed, try again later", re-run it from the
Actions tab, or merge any commit to `main` to kick a fresh one.

## Layout

The site is organized around one free app and its optional add-ons: the
software is the whole product; the hardware and the Private Line are extras you
add only if you need them. Each has a page of its own. The homepage presents the browser and desktop options, feature guides and agent skill.

- `index.html` links to the browser app and desktop downloads. The landing page
  uses sample screenshots and never starts an AMS session on its own.
  `assets/browser.webp` shows the browser Remote control task with sample
  devices. The desktop image is shared with the feature guide screenshots.
- `app/index.html` boots the shared bundle through `assets/browser-app.js`.
  Serve `/app` as a directory with a trailing slash. Keep the same origin to
  preserve browser devices and preferences. Use `/app/#remote-control` or
  `/app/#support` for task links. The bare app URL restores the last view.
- `features/`: one page per feature, with an image, capabilities, and the
  steps to get started. The full screenshots in `assets/features/workspaces/`
  show the AllMyStuff Tasks interface, including the Quick access overview.
  The previews in `assets/features/` are close-ups of the same controls.
  Both sets use the desktop UI with sample devices, files, permissions, services,
  and performance readings. The old Device setup
  URL redirects to Fleet setup in Private networking. The Hardware KVM feature URL redirects
  to its controls in Remote control. The hardware product guide remains at `/hardware/`.
- `scripts/sync_navigation.py`: updates the shared header and footer in the
  checked-in HTML. Every content page includes the feature bar, with titles,
  links, and thumbnails from the homepage grid. After changing the grid or shared navigation, run
  `python scripts/sync_navigation.py`. Site validation checks for drift.
- `software/`: redirects for previous feature and console addresses.
- `hardware/`: optional, the CEC KVM line: OS-down recovery demo, wiring diagram, full specs. Plain HTML + vanilla JS, no framework.
- `service/`: the upcoming Private Line, a managed VPS with its own cec.direct subdomain, automatic TLS, and signaling/STUN/TURN services. The page compares it with the free shared layer and links to the CEC contact form.
- `linux/`: Linux in detail: remote control by desktop session (GNOME Wayland and X11 full control, other Wayland view-only via the portal, headless), native SMB drive mapping, packages, Always On, the honest limits of unattended access, and a troubleshooting checklist. Mirrors `AllMyStuff/docs/linux-remote-desktop.md`; keep the two in step. Plain HTML.
- `faq/`: every question, grouped by topic.
- `download/` suggests the desktop installer for the visitorâ€™s operating system and includes setup instructions, alternative packages, shell commands and checksums. The platform picker is optional on mobile. Static links work without JavaScript. The GitHub releases API supplies versioned installer links, sizes and SHA-256 digests when available.
- `install.sh` / `install.ps1`: the one-liner URLs the site advertises (`curl -fsSL https://allmystuff.works/install.sh | sh`). They are thin stubs that fetch and run the canonical installers maintained in the app repo (`AllMyStuff/scripts/install.{sh,ps1}`), forwarding all flags: one source of truth, zero drift.

Notes:
- `support.js` loads React 18 from unpkg at runtime (pinned + SRI), so visitors need to be online, which they are; it's a website.
- The design-system files live under `ds/cec/` (no underscore-prefixed folders, so it deploys with or without Jekyll).

## Agent skill

Give an agent [allmystuff.works/SKILL.md](https://allmystuff.works/SKILL.md)
or install from a terminal with Node.js and the Skills CLI.

```sh
npx skills add https://allmystuff.works -g
```

The CLI discovers the file through
[`.well-known/agent-skills/index.json`](.well-known/agent-skills/index.json).
The index includes the description from the skill and a SHA-256 digest of
the published bytes. Both files are static and work without JavaScript.

Make edits in [the AMS source](https://github.com/mrjeeves/AllMyStuff/blob/main/skills/allmystuff/SKILL.md).
The **Sync AllMyStuff skill** workflow checks AMS `main` every 15 minutes
and can also be run manually on the website's `main` branch. Scheduled runs
can be delayed. When the skill changes, the workflow validates the site,
commits only the two generated files and requests a Pages build. It uses
the website's built-in Actions token. Existing installations stay untouched.

To preview a change locally, point the generator at your AMS checkout.

```sh
python scripts/sync_skill.py ../AllMyStuff/skills/allmystuff/SKILL.md
just build
```
