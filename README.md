# allmystuff.works

[Find a guide](https://allmystuff.works/docs/) · [Open the app](https://allmystuff.works/app/) · [Download](https://allmystuff.works/download/) · [Release notes](https://allmystuff.works/changelog/)

This repository serves the public site and a tested browser build of AllMyStuff.
The [AMS docs](https://github.com/mrjeeves/AllMyStuff/blob/main/docs/README.md)
cover setup and usage. The steps below are for maintaining the site.

## Run the website

Use Python 3.10 or later, just and Node.js 24. Open `http://localhost:8000/`
after starting the server.

```sh
just build
node --test scripts/check_browser.mjs
just dev
```

The home page uses screenshots of the Tideline wallpaper with a demo fleet, sample conversations and simulated performance readings. Only `/app/` starts an AMS session.

## Apps catalog

[Apps](features/apps/index.html) and [Docs](docs/index.html) share the groups,
links and search terms in [scripts/feature_map.json](scripts/feature_map.json).
Each group has a stable fragment link. Choose a name for the guide or an icon
for its screenshot when available. Listings and chapters work without JavaScript.

Run `python scripts/sync_navigation.py` after editing the map or the skill panel
on the homepage. The same panel appears on the Agents page. Both pages use
`assets/agent-panel.css` for that section.

The homepage links to the installation request in the [Sunwake guide](features/apps/sunwake/index.html).
Navigation sync reads the signed Domain Library to update the homepage download size,
the Apps listing and the game guide. CI checks the signature, package and transfer map.

## Update the guides

1. Edit the instructions and task table in [AMS docs/README.md](https://github.com/mrjeeves/AllMyStuff/blob/main/docs/README.md) and the chapter it links to. Preserve bookmarks when moving sections.
2. Edit the illustrated walkthrough in `features/<name>/index.html`. Each page has a screenshot and an example request for an agent. Names, search terms, groups and next steps live in [scripts/feature_map.json](scripts/feature_map.json).
3. From this website checkout, regenerate the [directory](docs/index.html), guide links and navigation. Use the matching AMS checkout while working on a pair of PRs.

```sh
python scripts/sync_navigation.py --ams ../AllMyStuff
python scripts/sync_navigation.py --ams ../AllMyStuff --check
just build
```

Commit the generated HTML and `scripts/guide_links.json` together. The snapshot
lets `just build` check navigation offline. For site-only layout changes run
`python scripts/sync_navigation.py`. Website CI compares the snapshot with AMS
`main`. Merge the AMS guides first, then check the website PR against them.
Keep links about a particular release pinned to its tag.

## Wallpaper feeds

[Calendar](wallpapers/calendar.json) and [rotation](wallpapers/rotate.json) are
public JSON examples for clients with wallpaper feed support. They use built-in
backgrounds. Keep these URLs stable when updating the schedules. A calendar
entry takes effect at local midnight and remains until the next date. Rotation
repeats at the specified minute interval.

## Refresh the browser runtime

The browser app uses [AMS v0.6.35](https://github.com/mrjeeves/AllMyStuff/tree/v0.6.35)
and [MyOwnMesh v0.4.15](https://github.com/mrjeeves/MyOwnMesh/tree/v0.4.15).
The tagged build carries the stamp `0.6.35+a4fdb1a61fbf5509`.
See the [release timeline](https://allmystuff.works/changelog/) and
[previous deployment notes](https://github.com/mrjeeves/allmystuff.works/blob/4d8c1441af14314a74269b616fc0a03ea5ec6a3e/README.md)
for older changes.

### Build and publish

1. Follow the [browser build guide](https://github.com/mrjeeves/AllMyStuff/blob/v0.6.35/gui/BROWSER.md) for the selected release or download its tested `allmystuff-browser` CI artifact.
2. Replace the entire `app/runtime/` directory with `gui/dist-browser/app/runtime/`. Copy the matching shell, notification worker, refresh assets and `assets/releases.json` from the same build. Preserve unrelated site files and newer screenshots. Correct release notes in AMS under `gui/changes/` and regenerate the export there.
3. Check the build stamp and release links on the home page, in the Chat guide and in `scripts/check_browser.mjs`. Run both checks above, open `/app/` in a disposable profile and confirm the version and device ID survive a reload.

### Link a phone

Use [Connect a phone](https://allmystuff.works/features/private-networking/#fleet-setup) to test pairing. An installed web app can have separate storage from a browser tab. Test in the instance you intend to keep.

## Notifications

Check [notification settings and browser delivery](https://github.com/mrjeeves/AllMyStuff/blob/main/docs/MESSAGES.md#notifications) in the paired browser. Test a closed-app alert separately from an in-app alert.

## Chat and Sharing

Follow [Chat](https://allmystuff.works/features/chat/) and [Sharing](https://allmystuff.works/features/sharing/) to test a conversation and a resource grant. An invitation alone leaves access unchanged.

## Browser identity and data protection

Keep the same origin and browser profile to preserve a device. Clearing site data can remove its identity and local history. Use a disposable profile for reset tests. See [browser storage and recovery](https://github.com/mrjeeves/AllMyStuff/blob/main/docs/USING-ALLMYSTUFF.md#use-a-browser-as-a-device) and the [privacy guide](https://allmystuff.works/privacy/).

## Deploy

GitHub Pages publishes the root of `main` after merge. Check **Pages build and deployment**, then open the changed pages on the live site. A website build validates checked-in files. It leaves the compiled app unchanged.

## Layout

- `index.html`, `features/` and `docs/` contain the home page, walkthroughs and searchable directory. Old `software/` and feature addresses redirect to their successors.
- `app/index.html` loads the browser through `assets/browser-app.js`. Keep the trailing slash in `/app/`. Hash links such as `/app/#remote-control` select a task.
- `assets/features/workspaces/` contains full screenshots. `assets/features/` holds close-ups. Design tokens live under `ds/cec/`.
- `download/`, `install.sh` and `install.ps1` point to the AMS releases and installers. Keep `linux/` aligned with the [Linux guide](https://github.com/mrjeeves/AllMyStuff/blob/main/docs/linux-remote-desktop.md).
- `hardware/`, `service/` and `self-host/` explain optional hardware, Private Line and self-hosting.

## Agent skill

Give an agent [allmystuff.works/SKILL.md](https://allmystuff.works/SKILL.md) or run `npx skills add https://allmystuff.works -g`.

Edit the [skill and its task guides in AMS](https://github.com/mrjeeves/AllMyStuff/blob/main/skills/allmystuff/SKILL.md). The **Sync AllMyStuff skill** workflow checks AMS `main` every 15 minutes and also runs manually. It validates and mirrors the entry point, [task guides](references/) and [discovery index](.well-known/agent-skills/index.json) from the same revision, then requests a Pages build. Installed copies stay unchanged.

Preview the mirror locally with these commands.

```sh
python scripts/sync_skill.py ../AllMyStuff/skills/allmystuff/SKILL.md
just build
```

## App Library

The public catalog at [`/library/`](https://allmystuff.works/library/) is a
static directory. One search covers built-in tools from the guide map and
installable apps from the signed Domain Library. Built-ins link to their
guides. The [built-in filter](https://allmystuff.works/library/#built-in)
and individual categories can be bookmarked. The existing
[App guides](https://allmystuff.works/features/apps/) page keeps its task
index, previews and links to setup instructions.

Browsing the directory doesn't start AMS or contact a fleet. The
separate [`/app/`](https://allmystuff.works/app/) client handles review,
installation and fleet sync. In a fresh browser, connect to the fleet first.
On a phone with a connected Home Screen instance, copy an app link into
**App Library → Add library → View app** in that instance.

**Open in AMS** links to the app's detail page. AMS checks its installed
apps locally. If the ID is installed, it shows that copy with **Open** and
**App settings**. **View online listing** shows the signed catalog version.
For a new app, AMS opens the signed listing directly. Following the link
never launches, installs or updates the app on its own.

`scripts/library_online.py` follows the signed root and its category links.
Run `python scripts/sync_navigation.py` to refresh the HTML and icons under
`assets/library/`. Never build the listing by globbing the packages folder.
It also contains earlier releases. Keep app IDs and category paths stable so
copied links keep working. The Notes detail page lives at
`/library/home.notes/`. The earlier `/library/#app-home.notes` link still
points to its card.

Game cards and detail pages share one list of ways to play. Live player
counts come from the listed package's room limit. When a game adds or
removes Chat turns or pass-and-play, verify the game and update
`CHAT_TURNS` or `PASS_AND_PLAY` in `scripts/library_online.py` along with
the catalog tests. The package format does not declare those two modes.

Use the desktop handler for library links. Include the same encoded library
URL, category path and app ID in the optional link for phones. A visitor
must explicitly choose the web app. Keep installs and updates on the signed
library channel, including in the prompts offered to agents.

The signed root under `libraries/` is the catalog offered by allmystuff.works.
Keep the publisher key outside this repository. Never use the AMS binary release key.

1. Check the exact tag’s `Sunwake.amsapp` and `latest.json`. For other apps, use reviewed Public builds. The recipe references their content-addressed packages in `libraries/`. To update one, point a staging recipe at the new build, then record its new hashed path in `scripts/featured.json`. Raise the revision and renew the expiry before it lapses. Keep the same URL, library ID and key. If a category would exceed 256 KiB, split it into subcategories.
2. Run these commands with the AMS CLI and Node.js 22.18+ in a clean staging folder. The recipe resolves its cover relative to the recipe file.

```sh
allmystuff apps domain build scripts/featured.json --release ../Sunwake/latest.json --file ../Sunwake/Sunwake.amsapp --key-ref allmystuff-works --out ../library-stage --dry-run
allmystuff apps domain build scripts/featured.json --release ../Sunwake/latest.json --file ../Sunwake/Sunwake.amsapp --key-ref allmystuff-works --out ../library-stage --yes
allmystuff apps domain check ../library-stage/featured.amslib
```

3. Copy the public output files into `libraries/`, including each `.blocks.json` transfer map. Keep existing packages and maps. Update the signed root last. Run `python scripts/sync_navigation.py`, `python scripts/check_site.py` and `node --test scripts/check_browser.mjs`. Check a nested link in the web app and the desktop handler.
4. After deployment run `allmystuff apps domain check https://allmystuff.works/libraries/featured.amslib` to verify CORS, signatures, child listings and bytes. To share the entire collection, post its web link in AMS Chat.
