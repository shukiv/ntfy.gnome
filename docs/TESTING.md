# Verification

[Documentation home](../README.md#documentation) · [Development](DEVELOPMENT.md) · [Troubleshooting](TROUBLESHOOTING.md)

## Automated

- `npm run check`: JavaScript syntax, metadata/schema agreement, strict GSettings
  validation, and Node behavioral tests.
- `node --test tests/history.test.js`: execute the real per-topic message
  renderer with menu/clock doubles; verify directly visible multiline bodies
  inside the right subscription, no repeated topic title, message order,
  timestamps, explicit browser actions, and clearing one topic or all topics.
  Also verifies row labels with count and status, the badge total, muted
  reception, the 20-message cap per topic, discarding messages of removed or
  retargeted subscriptions, and accessible count/mute text.
  Publishing from a topic's message box: trimmed UTF-8 body sent by POST to that
  topic, the server's keyring token, one request per Enter while sending, text
  kept with a URL-free reason on HTTP or network failure, blank and over-4,096-
  byte input refused, a late result after a menu rebuild, and cancellation on
  disable.
  This checks menu composition, not native St layout or scrolling.
- `node --test tests/replay.test.js`: saved replay state round-trips, discards
  malformed or oversized input, bounds future checkpoints, and keeps only the
  newest message IDs.
- `npm run test:integration`: real GJS and Soup 3, using a loopback fixture for
  UTF-8 streaming, duplicate delivery, reconnect, HTTP 403, redirect refusal,
  and cancellation during a pending read. It also publishes plain UTF-8 text
  anonymously and with a keyring bearer token, and reports a refused publish
  as HTTP 403.
- `npm run pack`: validate schema XML and the archive; GNOME compiles the schema
  during installation. The generated schema binary is excluded from the ZIP.
- `npm run test:preferences`: native GTK/libadwaita controls and GSettings with
  a minimal replacement for the Shell preferences host. Tests construction,
  adding, duplicate validation, enabling/disabling, removal, malformed saved
  settings, and closing. It also follows the subscription key button, saves,
  replaces and removes real keyring tokens, verifies masked entry clearing,
  and tests inline token validation. Use `xvfb-run -a` without a display.
- `npm run test:keyring`: real libsecret store/read/delete, server isolation,
  missing credentials, cancellation, and refusing locked reads/deletions without
  prompting. All runtime suites use private D-Bus and disposable keyrings.

### Verified in the development container (2026-09-07)

40 Node tests, strict schema compilation, archive construction/integrity,
real GJS/Soup bearer authentication, native preferences, and real keyring tests
passed. GJS 1.82.3 and
libadwaita 1.7.6 were extracted into a temporary directory; no system desktop
installation was made. The container keyring reported a secure-memory allocation
warning and an internal warning when locking the test collection; headless GTK
reported a focus warning. The behavioral assertions passed, including locked
item handling. These environment warnings still require comparison on a desktop.
Accessibility behavior itself has not been tested.

The 0.3.0 submission candidate reran all 40 Node tests and the three native
suites successfully. Shexli 0.2.1 reported zero errors and two lifecycle warnings
about parent-owned objects/signals; the cleanup paths are documented in
[Publishing](RELEASING.md#static-review-linter). The archive includes license
text and schema XML, with schema compilation left to the GNOME installer.

The history regression reproduced the reported hidden-body problem before the
fix, then passed after replacing per-message submenus with visible sections.
The user's desktop screenshot confirms two connected subscriptions and a
received history entry in the previous version. The updated menu still needs
visual verification on that desktop.

### Idle watchdog verification (2026-09-10)

The user's desktop stayed **Connected** on both topics for two days without
messages. `ss` showed a single CLOSE-WAIT socket from GNOME Shell to the ntfy
server's proxy: both topics were multiplexed on one HTTP/2 connection, the
peer closed it, and libsoup 3.6.5 never completed the pending read. The 0.3.2
fix passed 47 Node tests and the real GJS/Soup integration test on that
desktop, including a new fixture that sends one message and then holds the
socket silent. The previous client failed that fixture, stuck at *connected*.

### Publishing verification (2026-12-06)

The topic message box passes 66 Node tests, including six that drive the real
entry handler, `publishMessage` and `AuthenticatedTransport`. The real GJS
1.82.3 / Soup 3.6.5 integration test, with GJS extracted into a temporary
directory, posts plain UTF-8 text anonymously and with a keyring bearer token,
and gets HTTP 403 for a refused topic. The real keyring suite also passed.
Shexli 0.2.1 reports only `EGO-M-004` for `shell-version`; `metadata.json` is
unchanged by this feature. Look at that finding before the next upload.

The sysadmin session installed `e380a71` on the owner's X11 desktop, and after
a Shell restart the owner reported the message box working on 2026-12-06. The
individual key checks in the acceptance table were not reported separately.

### Badge and icon verification (2026-09-08)

The 0.3.1 badge/icon update passes all 43 Node tests, syntax and schema checks,
archive construction/integrity, and Shexli with zero errors and the same two
documented lifecycle warnings. A native GJS smoke check opens the bundled SVG
through `Gio.FileIcon` and decodes it at 16, 32 and 48 pixels using GdkPixbuf.
The listing PNG decodes as 512 × 512 with transparency. The new badge tests
failed before implementation and passed afterward.

The previous native network/preferences/keyring results above are from 0.3.0;
those unchanged modules were not rerun for this panel update. Badge allocation,
theme contrast and actual Shell icon rendering still need desktop validation.

## Reported desktop (2026-09-08)

The owner ran `gnome-shell --version` on the test desktop and reported
**GNOME Shell 48.7**. This matches the existing `48` entry in `metadata.json`;
GNOME uses the major version for extension compatibility. The session type
has not been reported. This confirms the test environment's version, not a
complete acceptance pass of the submitted candidate.

## Desktop acceptance — pending

These checks require a real GNOME Shell session. A successful Node or GJS
networking test does not verify Shell actors, notification rendering, or GTK
preferences. The metadata's Shell versions are provisional targets.

| Scenario | Expected result |
| --- | --- |
| Enable with empty settings | Panel appears; add-topic guidance; no network request |
| ntfy panel artwork | Bundled logo loads without a network request; dims when muted |
| Notification banner and list icon | Bundled ntfy logo, matching the panel; no generic bell icon |
| Receive 1 / 10 / 25 messages on one topic | Badge and row count show 1 / 10 / 20 |
| Receive on two topics | Each row lists only its own messages; badge shows the total |
| Read history / toggle notification mute | Count is preserved; muted reception still increments it |
| Add valid topic | Row appears immediately; status becomes Connected |
| Invalid server/topic or duplicate | Error near form; existing subscriptions survive |
| Remove / Undo | Stream stops; Undo restores subscription |
| Disable one topic | Its stream stops; other topics continue |
| Publish a unique message | One notification and one history entry |
| Click **Write a message…**, type, press Enter | Typing goes to the box, the menu stays open, **Sent** appears and the box empties; the message arrives on the topic |
| Write to a topic whose token is read-only | **Not sent: HTTP 403 …**; text stays in the box |
| Message card appearance | Normal text brightness, not dimmed; time above, bold title, wrapped body; menu about 28em wide |
| Expand a subscription once | Its messages visible immediately; no second arrow, no shared Recent messages row |
| Title absent / Unicode / long text | Useful fallback; literal markup; multiline and unbroken text wrap |
| 20 messages / one long message | History scrolls; last message, links and menu controls remain reachable |
| Receive while reading history | Count updates without stealing focus; reopening shows new content |
| Clear messages (topic) / Clear all messages | Topic or all topics empty; counts and badge update; action disabled when empty; server messages unaffected |
| Remove or retarget a subscription | Its retained messages are discarded; other topics keep theirs |
| Priorities 1–2 / 3–5 | Low / normal urgency; never critical |
| GNOME Do Not Disturb | No popup for incoming messages |
| Extension notification mute | Messages still appear in recent history |
| HTTP(S) click action | Browser opens only after explicit user action |
| Offline / online / suspend | Retry status; reconnection; cached recovery where available |
| Silent stream (no keepalive for 75 s) | *No data received* retry status; reconnects; two HTTP/1.1 sockets, one per topic |
| HTTP 403 | Actionable error with *retrying in Ns*; retries from 30 s up to 5 min; recovers without **Reconnect** once access is granted |
| Keyring locked at login | Status shows the wait; connects by itself after the keyring unlocks |
| Publish while locked or logged out | Messages arrive with banners after unlock or login; earlier messages are not repeated |
| Save/replace server token | Shared subscriptions reconnect; other servers stay connected |
| Keyring locked or token missing | No anonymous request; actionable state in panel |
| Unlock in Preferences | Native keyring prompt if needed; affected server retries |
| Remove server token | Item removed from keyring; affected server uses anonymous access |
| Close Preferences during token operation | Pending operation cancelled; no updates to destroyed widgets |
| Disable during connect/read/retry | No later notifications, callbacks, timers, or actors |
| Lock and unlock | Extension stops, clears message lists, saves checkpoints, and resumes from them |
| Rapid disable/enable cycles | One panel indicator and one client per enabled topic |
| Open/close preferences repeatedly | No signal-handler warnings |
| Keyboard, scaling, light/dark | Native focus behavior and readable controls |
| Panel badge at normal/high DPI and light/dark styles | One- and two-digit counts remain readable and aligned; no clipped icon or badge |
| GNOME 46 / 47 / 48 / 49 / 50 / 51 | Complete smoke pass before release support is claimed |
