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

The [Apps page](features/apps/index.html) builds its shelves from the same tasks
as the guide directory. Edit `CATEGORIES` and `DOWNLOADS` in
[`scripts/guides.py`](scripts/guides.py) and run `python scripts/sync_navigation.py`.
Each category has a stable fragment link. By default its card shows the first
three app icons. Games uses a cover from Sunwake. All listings and guide chapters
remain accessible without JavaScript.

The homepage, catalog and [Sunwake page](features/apps/sunwake/index.html) read
[the publisher's release file](https://raw.githubusercontent.com/mrjeeves/Sunwake/main/latest.json)
on page load. [The loader](assets/sunwake.js) checks the app ID, version, size,
digest format and release URLs. It pairs the displayed build with its tagged
download. No package is fetched until a visitor clicks Download. The checksum
is supplied by the publisher. The site does not verify the downloaded file.
If the metadata is unavailable, the stable GitHub latest download and browser
player still work. Changes to the player host or screenshots need a site review.

## Update the guides

1. Edit the instructions and task table in [AMS docs/README.md](https://github.com/mrjeeves/AllMyStuff/blob/main/docs/README.md) and the chapter it links to. Preserve bookmarks when moving sections.
2. Edit the illustrated walkthrough in `features/<name>/index.html`. Each page has a screenshot and an example request for an agent. The home page supplies the app names and links. Search terms and groups live in [scripts/guides.py](scripts/guides.py).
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

The browser app uses [AMS v0.6.26](https://github.com/mrjeeves/AllMyStuff/tree/v0.6.26)
and [MyOwnMesh v0.4.12](https://github.com/mrjeeves/MyOwnMesh/tree/v0.4.12).
The tagged build carries the stamp `0.6.26+7bcd58a9b17cc49f`.
See the [release timeline](https://allmystuff.works/changelog/) and
[previous deployment notes](https://github.com/mrjeeves/allmystuff.works/blob/628ef1b1e505935783474d1081c21b2e111c5625/README.md)
for older changes.

### Build and publish

1. Follow the [browser build guide](https://github.com/mrjeeves/AllMyStuff/blob/v0.6.26/gui/BROWSER.md) for the selected release or download its tested `allmystuff-browser` CI artifact.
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

## Featured Domain Library

Use the publisher’s `ams://library/add?` link for the main action and put the matching `/app/#library?` link beside it as **Open in browser**. Keep the same encoded library URL, category path and app ID in both. Include `assets/library-links.js` on the page. It sends phones directly to the web preview and offers the same preview automatically when a desktop click leaves the page focused. A browser prompt can interrupt that fallback, so always include the direct web link.

The signed root under `libraries/` is the catalog offered by allmystuff.works. The release loader separately reports Sunwake’s latest upstream download. Use the reviewed release tag to update the curated offering. Keep the publisher key outside this repository. Never use the AMS binary release key.

1. Check the exact tag’s `Sunwake.amsapp` and `latest.json`. Raise the revision and renew the expiry in `scripts/featured.json` before expiry. Keep the same URL, library ID and key. Update the curated version on the game page.
2. Run these commands with the AMS CLI and Node.js 22.18+ in a clean staging folder. The recipe resolves its cover relative to the recipe file.

```sh
allmystuff apps domain build scripts/featured.json --release ../Sunwake/latest.json --file ../Sunwake/Sunwake.amsapp --key-ref allmystuff-works --out ../library-stage --dry-run
allmystuff apps domain build scripts/featured.json --release ../Sunwake/latest.json --file ../Sunwake/Sunwake.amsapp --key-ref allmystuff-works --out ../library-stage --yes
allmystuff apps domain check ../library-stage/featured.amslib
```

3. Copy the public output files into `libraries/`, retaining older packages. Update the signed root last. Check the website and web app together. After deployment run `allmystuff apps domain check https://allmystuff.works/libraries/featured.amslib` to verify CORS, signatures, child listings and bytes. To share the entire collection, post its web link in AMS Chat.
