# Publishing on extensions.gnome.org

[Documentation home](../README.md#documentation) · [Desktop tests](TESTING.md) · [Installation](INSTALLATION.md)

## Current test build

Version **0.5.0** adds a **Write a message…** box to each subscription's menu
entry. Enter publishes the text to that topic as plain UTF-8, using the
server's keyring token when one is saved. It also adds the Preferences switch
**Show ntfy icon in the top bar** (merged from PR 2). The owner tested the
message box on their X11 desktop on 2026-12-06. Local Shexli 0.2.1 reports only
`EGO-M-004` for `shell-version`; it reports the same on the approved 0.4.1
source, so it is a limit of that release of the linter.
0.5.0 was uploaded to extensions.gnome.org on 2026-12-06 from commit `2cee989`
and is **awaiting review** (review page 79565, listed as "0.5.0 (5)
Unreviewed"). The site's own Shexli check found no issues.

Version **0.4.1** (approved 2026-11-05) adds `51` to `shell-version`.
The code is unchanged from 0.4.0. None of the removals in the
[GNOME 51 migration guide](https://gjs.guide/extensions/upgrading/gnome-shell-51.html)
affect it, and a user reported 0.4.0 working on GNOME Shell 51.1 in
[issue #1](https://github.com/shukiv/ntfy.gnome/issues/1).

Version **0.4.0** (approved 2026-10-31) lists messages inside each
subscription, with a per-topic count in the row label, a 20-message limit per
topic, and **Clear messages** per topic. The shared Recent messages list is
removed; **Clear all messages** replaces **Clear recent messages**. Every
error state now retries by itself, and replay checkpoints persist in the new
`replay-state` setting so messages published during a lock, logout or restart
are fetched afterwards.

Version **0.3.2** (not uploaded) fixes subscriptions that stayed
**Connected** without receiving anything after the server's proxy dropped the
shared HTTP/2 connection. Each topic now uses its own HTTP/1.1 connection, and a
stream that is silent for 75 seconds is abandoned and reconnected with the
status *No data received*. The real GJS/Soup integration test covers the stall.

Version **0.3.1** adds the ntfy panel logo and a badge showing the retained
message count (up to 20). Reading the history preserves the count; clearing it
hides the badge. Muting desktop notifications dims the logo and keeps receiving.

Download the [0.3.1 candidate ZIP](https://github.com/shukiv/ntfy.gnome/releases/download/v0.3.1-rc.1/ntfy%40shukiv.github.io.shell-extension.zip)
and [checksums](https://github.com/shukiv/ntfy.gnome/releases/download/v0.3.1-rc.1/SHA256SUMS)
from the [GitHub prerelease](https://github.com/shukiv/ntfy.gnome/releases/tag/v0.3.1-rc.1),
or build from `main`. Desktop visual validation remains pending. The prerelease
ZIP predates the lifecycle cleanup in `1609f0d`; the extensions.gnome.org upload
was built from that commit.

## Submission status

Version **0.4.1** was uploaded to extensions.gnome.org on 2026-11-05 from
commit `27d6da9` (ZIP SHA-256 `09e2a3a5d1bf44508ddca834b4a80420d3346978af233953463ade9ed66dd89f`)
and was **approved the same day** by JustPerfection with no comments (review
page 77913). The listing now maps Shell 46–51 to 0.4.1; 0.4.0 also stays
**Active**. The site's diff against 0.4.0
changes only `metadata.json`, and Shexli reported no issues.

Version **0.4.0** was uploaded to extensions.gnome.org on 2026-10-31 (ZIP
SHA-256 `7564eb981f33e0f17e6e4a1594abf244d02c483d929e5cfbe827efcb6126e1b1`)
and was **approved the same day**: review page 77516 lists "0.4.0 (3)" as
**Active**, reviewed by JustPerfection with no further comments, and the
[ntfy for GNOME — extension 10898](https://extensions.gnome.org/extension/10898/ntfy-for-gnome/)
listing now answers HTTP 200 to anonymous visitors. The site's Shexli run
reported no issues.

On 2026-10-31 the reviewer asked for two changes to 0.3.1 (review page
74854): import Soup without a `?version=3.0` query, and make timeout cleanup
visible in one place instead of across several modules. Both are done in
`main`: `lib/transport.js` imports `gi://Soup`, and `lib/timeouts.js`
registers every main-loop timeout so `disable()` clears them with one call.
The site now marks 0.3.1 **Rejected**.

Version **0.3.1** was uploaded on 2026-09-08 from commit `1609f0d`. The
earlier **0.3.0** submission from 2026-09-07 had no reviewer comments; the
site marks it **Rejected** now that newer versions supersede it. The listing returns HTTP 404 to
anonymous visitors, so the owner's account view is the evidence for this status.
Source is available on `main`, and the GitHub repository is public.

The [original 0.3.0 prerelease](https://github.com/shukiv/ntfy.gnome/releases/tag/v0.3.0-rc.1)
retains the submitted ZIP and its checksums. Building from current `main`
produces the newer candidate above.

Submit at [extensions.gnome.org/upload](https://extensions.gnome.org/upload/)
using your GNOME Extensions account. `gjs.guide/extensions/` contains developer
documentation; the upload form is on extensions.gnome.org.

| Field | Prepared value |
| --- | --- |
| Name | ntfy for GNOME |
| GNOME listing | `https://extensions.gnome.org/extension/10898/ntfy-for-gnome/` — 0.5.0 uploaded 2026-12-06 and awaiting review (review 79565); 0.4.1 approved 2026-11-05 (review 77913); 0.4.0 approved 2026-10-31 and still Active; 0.3.2 was never uploaded |
| UUID | `ntfy@shukiv.github.io` |
| User-facing version | `0.5.0` in `version-name`, uploaded 2026-12-06 and awaiting review; `0.4.1` approved 2026-11-05; `0.4.0` approved 2026-10-31; `0.3.1` (2026-09-08) and `0.3.0` (2026-09-07) are marked rejected |
| Homepage | `https://github.com/shukiv/ntfy.gnome` — publicly accessible |
| License | GPL-3.0-only; selected by the owner |
| Archive | `dist/ntfy@shukiv.github.io.shell-extension.zip` — 0.5.0 upload SHA-256 `d78e674a59ec45bf01dd812938aa8a01c391dfee29a07af17c46dd3df4300858` (43,310 bytes); 0.4.1 upload SHA-256 `09e2a3a5d1bf44508ddca834b4a80420d3346978af233953463ade9ed66dd89f`; the 0.4.0 upload had `7564eb981f33e0f17e6e4a1594abf244d02c483d929e5cfbe827efcb6126e1b1`; the 0.3.1 upload had `1349c4f7f12133b668fa69697bbdacfeec231f326ec2422d0067bd0c538b9f4e` |
| Shell targets | 46–51 declared in the 0.4.1 submission (0.4.0 declared 46–50); desktop validation remains pending |
| Reported test desktop | GNOME Shell 48.7, reported by the owner on 2026-09-08; matches the `48` entry. GNOME Shell 51.1 on Wayland (Fedora 45), reported by a user in [issue #1](https://github.com/shukiv/ntfy.gnome/issues/1) on 2026-11-05; matches the `51` entry |

The namespace follows the maintainer's GitHub account. GNOME treats the change
from `ntfy@ntfy.gnome` as a new extension: follow the
[prototype migration](INSTALLATION.md#migrate-from-the-prototype) on existing
desktops. Settings and keyring identities are retained.

The numeric `version` field is assigned by extensions.gnome.org. Keep it out of
source metadata and use `version-name` for the visible project release. See
[GNOME's metadata reference](https://gjs.guide/extensions/overview/anatomy.html#metadata-json-required).

## Validation for this submission and future updates

The owner selected GNU GPL version 3. The applied terms are in
[LICENSE](../LICENSE), with the full license text in [COPYING](../COPYING).
The owner also approved public repository access; both steps are complete.

1. The test desktop is GNOME Shell 48.7. Record its session type, install this
   exact candidate and complete the [desktop acceptance checks](TESTING.md).
   Record verified versions and adjust `shell-version` in an update if needed.
2. Review the implementation and the [architecture](BLUEPRINT.md). The maintainer
   must be able to explain the submitted code; GNOME permits AI assistance as
   a development tool but expects the maintainer to understand and justify it.
   See the [review guidelines](https://gjs.guide/extensions/review-guidelines/review-guidelines.html#extensions-must-not-be-ai-generated).
3. Build the final ZIP after any metadata or code changes:

```sh
npm run check
python3 scripts/pack.py
sha256sum dist/ntfy@shukiv.github.io.shell-extension.zip
```

Use the new UUID's ZIP, not a leftover prototype ZIP in `dist/`.
The package contains JavaScript sources, metadata, stylesheet, the schema XML,
the ntfy SVG and license notices. The artwork retains Apache-2.0 terms; see
[attribution](../icons/NOTICE) and [license](../icons/LICENSE-Apache-2.0).
GNOME compiles the schema during installation. It excludes
tests, Python scripts, documentation, npm files, and local credentials.

## Listing description

The description in `metadata.json` is ready for the listing:

> Receive ntfy notifications in GNOME Shell from ntfy.sh or your own server.
>
> Subscribe to public and private topics, store access tokens in the desktop
> keyring, and read each topic's last 20 messages inside its panel menu entry.
> Write a plain-text message to a topic from the same menu entry. Includes a
> panel message-count badge, connection status, automatic reconnection, a
> desktop notification switch, and an option to hide the panel icon.
>
> Requires libsecret and a desktop keyring for access tokens. Message lists
> are kept in memory and clear when the extension stops, including screen
> locking and logout; messages published meanwhile are fetched afterwards
> while the server still retains them.

For a listing screenshot, capture the actual updated panel with a harmless test
message and an expanded subscription showing it. An optional preferences screenshot
can show the token controls with an empty token field. Do not use the older
screenshot with the hidden message submenu or expose private message contents.

## Listing icon

The puzzle icon on extensions.gnome.org is stored by the website separately
from the panel icon. Installing a new ZIP does not update that website image.

1. Download [ntfy.png](https://github.com/shukiv/ntfy.gnome/releases/download/v0.3.1-rc.1/ntfy.png),
   or use `assets/ntfy.png` from this repository (512 × 512, transparent PNG).
2. Sign in to the account that owns
   [ntfy for GNOME](https://extensions.gnome.org/extension/10898/ntfy-for-gnome/).
3. Click the puzzle icon beside the extension name and upload the PNG.
4. Refresh the listing and Installed extensions page to check the result.

This is the icon workflow documented in the
[GNOME review FAQ](https://extensions.gnome.org/review/8331).
Both artwork files come unmodified from the requested
[Dashboard Icons ntfy page](https://dashboardicons.com/icons/ntfy).

## Submit for review

1. Sign in or register at [extensions.gnome.org](https://extensions.gnome.org/accounts/login/?next=/upload/).
2. Open [Add yours / Upload](https://extensions.gnome.org/upload/).
3. Upload `ntfy@shukiv.github.io.shell-extension.zip` from `dist/` and complete
   the site's submission form under the account that will maintain the extension.
4. Inspect the resulting listing and review page. Add the screenshot and any
   reviewer notes requested by the site.
5. Monitor the review and respond to each requested change. Uploading starts
   the review process; it does not mean the extension has been approved.

The owner completed the initial upload in their browser. This development
environment still has no authenticated extensions.gnome.org session; subsequent
uploads and account-only review actions need the owner's browser.

## After approval

0.4.1 is approved, so the listing installs through the browser integration.
For each later version, repeat the upload steps above; every upload opens a new
review page. An approved update does not reject the previous version: 0.4.0
stayed **Active** after 0.4.1 was approved, and the listing maps each Shell
version to the newest approved build. Monitor the account's review email and respond to reviewer requests
before uploading a replacement. A screenshot of the actual extension with
harmless message content is still worth adding to the listing.

The site's **Incompatible** label appears when its compatibility selector cannot
find an installable version for the detected Shell. Before approval no build was
available, so the label alone did not establish a runtime incompatibility. The owner has since reported GNOME Shell 48.7, which matches
the submitted `48` entry; no `48.7` metadata entry is needed. The browser's
detected version and the latest account-only review status remain unchecked. See the
[website's compatibility logic](https://extensions.gnome.org/static/js/extensions.aff5cff579c3.js)
and [GNOME's review-before-download explanation](https://extensions.gnome.org/about/).

Do not upload the same archive again solely to clear that label. Approval status
and actual desktop compatibility need to be checked separately.

## Review notes

The following points describe the candidate's implementation for a reviewer:

- `enable()` owns the panel, settings connections, Soup session and clients;
  `disable()` stops clients, cancels pending lookups/requests and retry timers,
  aborts Soup, disconnects settings signals and destroys the UI and notifications.
- Shell imports no GTK/Adwaita libraries; Preferences imports no Shell-only GI
  libraries. Packaged JavaScript is reachable from one of these entry points.
- Subscriptions stream JSON through Soup 3. Authentication reads libsecret
  asynchronously and uses an Authorization header, with no anonymous fallback
  after credential lookup failure and no redirect following.
- No shell commands, privileged helpers, bundled executables, telemetry, or
  clipboard-reading API are used by the extension. Token pasting is handled by
  the native password entry in Preferences.
- Only the normal user session is used. History and retry checkpoints are held
  in memory; screen locking disables the extension.

These notes support review; they do not replace native desktop testing or
guarantee approval. The current [GNOME review guidelines](https://gjs.guide/extensions/review-guidelines/review-guidelines.html)
are the authority for submission requirements.

### Static review linter

The candidate was checked with Shexli 0.2.1. Reproduce the check in a temporary
virtual environment, outside the extension package:

```sh
python3 -m venv /tmp/ntfy-ego-lint
/tmp/ntfy-ego-lint/bin/pip install shexli==0.2.1 tree-sitter==0.25.2 tree-sitter-javascript==0.25.0
/tmp/ntfy-ego-lint/bin/shexli dist/ntfy@shukiv.github.io.shell-extension.zip
```

The Tree-sitter version is pinned because 0.26.0 crashed in this container with
Shexli 0.2.1. The 0.3.0 submission reported two lifecycle warnings, `EGO-L-002`
for indicator children and `EGO-L-003` for the notification source's destroy
signal. Since 0.3.1, `disable()` destroys the icon, badge, notification toggle,
subscriptions section and recent submenu explicitly before the indicator, and
disconnects the tracked source signal before destroying the source. Each child
removes itself from its parent on destroy, so no double destruction occurs.
Check repeated enable/disable on the actual desktop after any lifecycle change.

## Later releases

Keep the public UUID and settings schema stable. Update `version-name` and the
package version together, rerun checks, and test each newly declared Shell
version. Upload through the same maintainer account, respond to review feedback,
and update this document with the public listing URL after approval.
