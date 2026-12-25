---
title: "mpv-dango (Local Video Scrobbler)"
description: Local video scrobbler plugin for mpv that syncs anime, TV shows, movies, and standalone anime movies/OVAs to Dango.
---

**mpv-dango** is a lightweight Lua plugin for **mpv** that tracks anime, TV series, movies, and standalone anime movies/OVAs and sends them to Dango's unified `POST /api/v1/scrobble` endpoint asynchronously using your system's built-in `curl`.

No custom `mpv` fork, `ffmpeg` download, or external daemon is required.

## Installation

### Linux / macOS

```sh
curl -fsSL https://raw.githubusercontent.com/dango-service/mpv-dango/HEAD/install.sh | sh
```

### Windows (CMD)

```bat
powershell -ExecutionPolicy ByPass -c "irm https://raw.githubusercontent.com/dango-service/mpv-dango/HEAD/install.ps1 | iex"
```

### Windows (PowerShell)

```powershell
irm https://raw.githubusercontent.com/dango-service/mpv-dango/HEAD/install.ps1 | iex
```

:::note[Environment overrides & local install]
You can override the target directory with `MPV_CONFIG_DIR` or install a specific branch/tag with `MPV_DANGO_REF` (for example `develop` or `v0.1.0`). Local checkouts continue to work with `./install.sh` (Linux/macOS) or `.\install.ps1` (Windows). Existing `dango.conf` files are preserved on upgrade.
:::

## Configuration (`script-opts/dango.conf`)

After installing, edit your `dango.conf` file:

- **Linux / macOS:** `~/.config/mpv/script-opts/dango.conf`
- **Windows:** `%APPDATA%\mpv\script-opts\dango.conf`

Set `server_url` to your Dango base URL and `api_key` to a Personal API Token (`dango_tok_...`). Bearer authentication and POST payloads are passed to `curl` over stdin via `-K -`, so your token is never exposed in process command-line arguments (`argv`).

## Sidecars (`dango.json`) & Anime Movies / OVAs

Place an optional `dango.json` inside the media folder (or show root folder when using `Season X/` subfolders), or a per-file `<video>.json` to override a single episode, movie, or OVA.

### Series Example

```json
{
  "title": "Frieren: Beyond Journey's End",
  "media_type": "anime",
  "season": 1,
  "identifiers": {
    "anilist_id": 154587,
    "tvdb_id": 424536
  }
}
```

### Standalone Anime Movie / OVA Example

To route standalone anime films and OVAs to **AniList** and **MyAnimeList** (instead of only Simkl/Trakt), Dango expects `media_type: "anime"` paired with `video_format: "movie"`, `season: 1`, and `episode: 1`:

```json
{
  "title": "Look Back",
  "media_type": "anime",
  "video_format": "movie",
  "identifiers": {
    "anilist_id": 174788
  }
}
```

`mpv-dango` also auto-detects anime movies and standalone OVAs when files live under an `/Anime/` folder, carry a fansub tag or `vose`/`vostfr`/`fansub` marker, or contain inline AniList/MAL catalog IDs. Non-anime movies (including dual-audio Western films) remain classified as `media_type: "movie"`.

## Offline Queue & Multi-Instance Safety

- **Durable chronological queue (`dango_queue.json`):** Written atomically via temporary file + rename so abrupt exits cannot corrupt queued events.
- **Multi-instance merging:** Multiple open `mpv` windows merge queue entries from disk on enqueue, retry, and completion so one instance never overwrites another's pending scrobbles.
- **Strict HTTP 2xx validation:** Only JSON responses with confirmed statuses (`queued` or `unchanged`) remove entries from the queue. Empty, HTML, or unconfirmed 2xx responses and `202 {"status": "partial"}` stay queued and retry with backoff.
- **UTF-8-safe `occurrence_id`:** Long fansub/CJK filenames are truncated cleanly on UTF-8 codepoint boundaries with an FNV-1a hash suffix to stay within Dango's 256-byte limit.

## Keybindings

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+u` | Force scrobble current video immediately |
| `Ctrl+Alt+u` | Flush offline queue and retry any rejected items (refreshing `dango.json` fields) |
| `Alt+d` | Show detected title, format, IDs, and queue status on OSD |
| `Ctrl+Alt+t` | Test connection to Dango (`/api/v1/auth/me`) |
