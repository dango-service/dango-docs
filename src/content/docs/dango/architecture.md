---
title: "Overview & Architecture"
---

Dango is designed around **three independent SQLite WAL databases** (using pure-Go `modernc.org/sqlite`, zero CGO required):

```mermaid
flowchart LR
    Sources["Plex / Jellyfin / Silo / Scrobble API"] --> Outbox["Transactional Outbox (dango.db)"]
    Outbox --> Priority["Resolution: Personal Overrides > Community Mappings > Auto Cache"]
    Priority --> Trackers["AniList / MyAnimeList / Trakt / Simkl"]
    Trackers -->|"Confirmed write"| Library["library_entries + Undo Snapshot"]
    Mappings["mappings.db (AniBridge v3)"] --> Priority
    Cache["catalog_cache.db (metadata & posters)"] --> Priority
```

## Three SQLite Stores

1. **`dango.db`**: Users, SHA-256 hashed API tokens (`user_tokens`), AES-256-GCM encrypted OAuth credentials (`user_tracker_auth`, `user_connections`), sync rules/settings, routing, local confirmed library (`library_entries`), transactional queue (`sync_outbox`), reversible snapshots (`sync_undo_snapshots`), personal overrides (`user_overrides`), and automatic title match cache (`automatic_identity_cache`).
2. **`mappings.db`**: Streaming-indexed SQLite database built from downloaded community JSON datasets under `data/mappings/`. It avoids holding hundreds of MB of JSON in RAM.
3. **`catalog_cache.db`**: Shared external catalog cache storing episode counts, release status (`FINISHED` / `RELEASING`), media format, `adult` flags, cross-IDs, and poster image blobs.
   - TTL for finished works: **30 days**.
   - TTL for airing/active works: **6 hours**.
   - Rebuilding `mappings.db` never wipes `catalog_cache.db`.

## Core Sync Invariants

- **Confirmed local library, never optimistic:** Returning `202 Accepted` on `/api/v1/scrobble` or enqueueing scan jobs never creates or advances `library_entries`. Local library entries update **only after at least one tracker confirms the write**.
- **Reversible writes (Outbox + Undo):** Every tracker mutation persists `Before` and `After` snapshots so Undo can safely restore prior progress/watch state and retries will not duplicate plays.
- **No guessing on ambiguous mappings:** When episode/season conversion is missing or ambiguous, Dango sends the item to the **Review Queue** rather than guessing.
