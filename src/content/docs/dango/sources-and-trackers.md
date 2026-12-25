---
title: "Sources & Trackers"
---

## Supported Sources

| Source | Playback / Progress | Scans | Watchlist (Plan to Watch) | Ratings Import |
| :--- | :---: | :---: | :---: | :---: |
| **Plex Media Server** | Webhooks & Poll | Poll / Full Scan | Yes | Yes |
| **Jellyfin** | Webhooks & Poll | Poll / Full Scan | **No** (disabled by design) | Yes |
| **Silo** | Completed plays (API v2) | Poll / Full Scan | Yes (opt-in) | No |
| **Scrobble API / Kodango** | `POST /api/v1/scrobble` | N/A | N/A | Optional |
| **mpv-dango** | `POST /api/v1/scrobble` | N/A | N/A | No |

![Dango Connections](/dango-docs/images/screenshots/connections.png)

## Supported Trackers

| Tracker | Anime | TV Series & Movies | Manga / Novels | Ratings | Watchlist | Undo |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **AniList** | Yes | No | Yes | Yes | Yes | Yes |
| **MyAnimeList** | Yes | No | Yes | Yes | Yes | Yes |
| **Trakt.tv** | Yes | Yes | No | Yes | Yes | Yes |
| **Simkl** | Yes | Yes | No | Yes | Yes | Yes |

## Per-API-Token Routing

In **Sync Routing**, each personal API token you create appears by its **name** so you can route different clients independently (for example, a KOReader token routing reading progress to AniList and MAL, and an `mpv-dango` token targeting anime, TV, or movie trackers).
