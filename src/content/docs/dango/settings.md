---
title: "Settings & Sync Rules"
---

Settings are cleanly split by media scope so video-only and reading-only toggles no longer clutter the same screen.

## 1. Sync Rules & Fields (General — Video & Reading)

![General Settings (Video & Reading)](/dango-docs/images/screenshots/settings-general.png)

![Category-Specific Settings Quick Links](/dango-docs/images/screenshots/settings-categories.png)

| Setting | Description |
| :--- | :--- |
| **Synchronize Progress** | Sends progress counters to AniList and MyAnimeList. Trakt and SIMKL maintain playback history independently. |
| **Synchronize List Status** | Updates list status automatically on AniList and MyAnimeList. When disabled, existing status is preserved. |
| **Synchronize Timeline Dates** | Sends supported start and finish dates to AniList and MyAnimeList. |
| **Track Repeats** | Updates supported repeat counters when a repeat cycle completes on AniList or MyAnimeList. |
| **Restart from #1** | Starts a new cycle when a new completion of entry #1 is confirmed. Other earlier entries never lower progress; historical scans alone do not prove a restart. AniList and MyAnimeList only. |
| **Auto-Resume Paused / Dropped** | Switches `Paused` or `Dropped` entries back to `Current` when new progress is confirmed. |

## 2. Series & Anime Matching (Video Only)

![Series & Movies Settings (Video Only)](/dango-docs/images/screenshots/settings-series.png)

Contains all TV, movie, and anime options in one place:

- **Scrobble Progress Threshold (default 85%):** Applies to **Plex** and **Jellyfin** playback/scans. Silo and the Scrobble API only emit completed plays.
- **Auto-Complete on Final Episode:** Marks AniList/MAL entries `Completed` when progress reaches the catalog total and the catalog marks the work finished.
- **Mark Previous Episodes as Watched (Backfill):** Opt-in for Simkl and Trakt. See [Auto-Trakt & Backfill](/dango-docs/dango/auto-trakt/).
- **Update Dates on Rewatch (Series / Anime):** Disabled by default so original viewing dates are preserved.
- **Import Personal Ratings** & **Rating Requires Completed Status:** Imports only your personal Plex/Jellyfin ratings (never community scores).
- **Synchronize Plan to Watch** + **Import Watchlist Now:** Imports Plex and Silo watchlists to compatible trackers enabled in Sync Routing.
- **Keep adult anime on AniList only:** Restricts adult anime to private entries on AniList and suppresses delivery to other trackers (`outbox.ErrSuperseded`).
- **Automatic Match Confidence Threshold (%)**: Defaults to `85%`. Set to `-1` to rely on mappings only.
- **Suggest episode correspondences in Trakt (Auto-Trakt):** Opt-in title/ID episode block comparison.
- **Anime Cross-Reference Mappings URL** (AniBridge v3) & **Exclusions** (genres, tags, collections).

## 3. Reading & Comics (Reading Only)

![Books Settings (Reading Only)](/dango-docs/images/screenshots/settings-books.png)

Contains all manga, manhwa, manhua, comic, and novel options:

- **Update Dates on Reread (Reading):** Disabled by default so original reading dates are preserved.
- **Keep adult reading on AniList only:** Restricts adult reading entries to private AniList entries and suppresses delivery to other trackers.
- **Upstream Reading Dataset URL** & **Rebuild Reading Mappings**.
- **Search reading IDs in connected catalogs** (`NovelCatalogLookup`).
