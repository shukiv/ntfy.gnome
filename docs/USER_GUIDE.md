# User guide

[Documentation home](../README.md#documentation) · [Installation](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)

## Add a subscription

1. Open the ntfy icon in the top bar and choose **Preferences…**.
2. On the **ntfy** page, find **Add a subscription**.
3. Enter the **Server URL**, for example `https://ntfy.sh`.
4. Enter the **Topic**, for example your own unique alert topic.
5. Click **Subscribe**. The panel's subscription row should become **Connected**.

The server field takes an origin: scheme, hostname, and optional port. Enter
the topic separately. These are examples of accepted server values:

| Server URL | Use |
| --- | --- |
| `https://ntfy.sh` | Hosted ntfy |
| `https://ntfy.jabali-panel.com` | Jabali ntfy server |
| `https://notify.example.org:8443` | Self-hosted server on a custom port |
| `http://localhost:8080` | Local development server |

Do not include `/docs/`, a topic path, URL query parameters, or a username and
password in the server field. Topics are case-sensitive and accept 1–64 ASCII
letters, digits, underscores, or hyphens. Up to 20 subscriptions can be saved.
You can use the same topic name on different servers, but cannot add the same
server/topic pair twice.

Public topics can be accessed by people who know their names. Use an
unguessable name for public tests, or configure server permissions and an
access token for private subscriptions.

Changes take effect immediately. Use the switch beside a subscription to stop
or resume that topic. The trash button removes it; the **Undo** toast restores
it. To change a server or topic, remove that subscription and add its replacement.
Removing a subscription retains its server's shared token.

## Connect to the Jabali server

For the subscriptions shown in the panel:

1. Open **Preferences → Access tokens**.
2. Set **Server URL** to `https://ntfy.jabali-panel.com`.
3. Paste your raw access token into **Access token** and click **Save token**.
4. Return to the **ntfy** page and subscribe to `jabali-backups` using that server.
5. Add `jabali-support` using the same server. Both subscriptions share the token.
6. Open the panel and check that each subscription reports **Connected**.

The token's account must have read permission for those topics. A saved token
does not grant new permissions. If both subscriptions already exist, just save
the token; their connections restart automatically.

The documentation URL `https://ntfy.jabali-panel.com/docs/publish/#access-tokens`
is a help page, not a Server URL. ntfy supports access tokens for both publishing
and subscribing; see the [ntfy access-token documentation](https://docs.ntfy.sh/publish/#access-tokens).

## Manage access tokens

Open **Preferences → Access tokens**, or use the key button beside an existing
subscription to select its server automatically.

Paste only the token value, usually beginning with `tk_`. Do not include the
word `Bearer`, quotes, spaces, or line breaks. The field is masked and clears
after submission. It does not load a saved token back into the editor.

| Control | Effect |
| --- | --- |
| **Save token** | Save or replace the token for this server and reconnect its subscriptions |
| Pencil button (**Replace token**) | Select a saved server so you can paste a replacement |
| **Unlock** | Ask the desktop keyring to unlock if needed, then retry this server |
| Trash button (**Remove token**) | Delete the local keyring item and return this server to anonymous access |

One token applies to all subscriptions on the exact server origin. Scheme and
non-default port matter; `https://notify.example.org:8443` is a different server
from `https://notify.example.org`. Separate tokens for different topics on the
same server are not supported.

Tokens live in the desktop keyring. The extension's settings contain only the
server and a keyring reference. Requests send tokens in the Authorization
header over HTTPS; HTTP tokens are accepted only for localhost/loopback testing.
Redirects are refused. A missing or locked saved token stops that connection
until repaired, without silently falling back to anonymous access.

Create tokens in the server's web account or ask its administrator. Replacing
or removing a local token does not revoke it on the server. ntfy describes
[token creation and use](https://docs.ntfy.sh/publish/#access-tokens) in its manual.

## Read messages

Messages are listed inside their own subscription. A row such as
**jabali-backups (3) — Connected** has three retained messages; open it to read
them below the server, status, and topic actions. Each message is one card
with its local date/time, optional bold title, and message text.
There is no second message submenu and no shared list across topics. Text
wraps, including multiline messages; scroll within the expanded topic when the
list is longer than the screen. The latest received message appears first.

**Open link** appears when the publisher supplied an accepted HTTP(S) click
link. **Open topic** opens the topic's web page. Neither action opens a browser
until you select it. Your browser may need its own ntfy login; the extension
does not pass its keyring token to the browser.

Each subscription retains its last 20 messages, so a busy topic cannot push
out another topic's messages. The badge beside the ntfy logo in the top bar
shows the total across all subscriptions. It appears after a message arrives
and continues updating while desktop notifications are muted. Reading messages
does not change the count. **Clear messages** inside a subscription empties
that topic; **Clear all messages** empties every topic and hides the badge.
Neither deletes messages from the ntfy server or clears GNOME's notification
list. Removing a subscription, or changing its server or topic, discards its
retained messages.

A topic takes a fresh snapshot each time you expand it. If a message arrives
while you are reading, the counts update; collapse and reopen the row to refresh
its contents without changing focus during an incoming burst.

Message lists clear when the extension is disabled, including during screen
locking, logout, or Shell restart. The extension remembers where each topic
stopped, so the next start fetches messages published meanwhile and notifies
you of them, as long as the server still retains them (12 hours by default on
ntfy). Messages you already saw are not repeated. A new subscription, or one
that was switched off, starts from the present instead of loading the server's
cache. The lists are not a persistent inbox.

## Write to a topic

Open a subscription's row, click **Write a message…**, type your text and
press Enter. The extension publishes it to that topic as plain text, using the
server's access token from the keyring when one is saved. **Sent** confirms
that the server accepted it and the box empties. On failure the text stays so
you can press Enter again, and the reason appears below the box:
**HTTP 403 — check Access tokens and topic permissions** means the token, or
anonymous access, may read but not write this topic.

Messages are limited to 4,096 bytes of UTF-8 text, ntfy's default limit. There
is no title, priority, tag or attachment field. A message you send comes back
on the subscription like any other: it is counted, listed after you reopen the
topic, and raises a desktop notification unless notifications are muted.
Sending works for switched-off subscriptions too.

## Notifications and connection controls

| Control or status | Meaning |
| --- | --- |
| **Desktop notifications** | Turn desktop notification delivery on or off; reception and recent history continue |
| Subscription arrow | Show server, connection details, **Open topic**, and the message box |
| **Write a message…** | Type and press Enter to publish to this topic |
| **Sent** / **Not sent: …** | Result of the last message written from this topic |
| **Connected** | The subscription stream is open |
| **Reconnecting (Ns)** | A temporary failure occurred; another attempt is scheduled |
| **Connected — older messages unavailable** | The server reported a truncated replay; some older messages may be missing |
| **Disabled** | This subscription's switch is off in Preferences |
| *Error* — retrying in Ns | The server, keyring, or token rejected the attempt; the extension keeps retrying by itself |
| **Reconnect** | Retry all enabled subscriptions at once instead of waiting |

GNOME's **Do Not Disturb** setting is respected. ntfy priorities 1–2 use low
notification urgency and go to the notification list without a banner.
Priorities 3–5 use normal urgency; none bypass Do Not Disturb as critical alerts.
The extension's mute switch does not remove notifications already delivered.
The ntfy panel logo dims while muted; the badge remains readable and reception
continues. The panel button's accessible name includes the mute state and count.

**Preferences → Panel → Show ntfy icon in the top bar** hides the whole panel
button. Messages and desktop notifications keep arriving, but the menu with the
message lists, the mute switch and **Reconnect** is unreachable until the icon
is shown again. Open Preferences from the Extensions app to turn it back on.

For HTTP or keyring error states, use the [troubleshooting table](TROUBLESHOOTING.md#connection-and-token-errors).

## Send a test message

After subscribing to a public test topic on `https://ntfy.sh`, wait for
**Connected**, then run this with your own topic name:

```sh
curl --fail-with-body -H 'Title: GNOME subscription test' \
  --data-raw 'Your GNOME subscription works.' \
  https://ntfy.sh/YOUR_UNIQUE_TOPIC
```

You should see the text inside the topic's row and, if notifications are enabled
and Do Not Disturb is off, a desktop banner. You can also send from the panel
menu; see [Write to a topic](#write-to-a-topic).

Attachments, publisher action buttons beyond the HTTP(S) click link, message
updates/deletions, and persistent history are not implemented. Message titles
are limited to 256 and bodies to 4,096 JavaScript string units; very large
messages may be shortened. HTML/Markdown is displayed as plain text.
