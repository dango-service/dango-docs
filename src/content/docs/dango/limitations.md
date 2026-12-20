---
title: "Limitations & Notable Behaviors"
---

Understanding these deliberate guardrails and upstream constraints avoids surprises when running Dango.

## Trakt Anti-Duplicate History Guardrails

Dango verifies every reversible Trakt history write by re-reading Trakt immediately after `POST /sync/history`:

- **`Trakt history was not confirmed with exactly the requested individual plays`**: The immediate readback returned a different number of new `history_id` entries than expected (often due to eventual consistency, another scrobbler writing concurrently, or a pre-existing play).
- **`Trakt history changed during an unconfirmed sync; refusing to duplicate or guess the previous write`**: On retry, Trakt's `HistoryIDs` no longer match the saved `Before` snapshot. Dango refuses to send the play again so it never duplicates history or guesses which IDs belong to Undo.

Check the episode in Trakt: if it is already marked watched, click **Dismiss** on the DLQ item.

## Duplicate Timestamps from Sources (e.g., Silo)

Scan idempotency keys include the exact source `watched_at` timestamp. If a server emits the same episode twice with slightly different `watched_at` values (e.g., two minutes apart), Dango queues two distinct events. Simkl closes the second as `superseded (not applied)`; Trakt may hit the unconfirmed-history guardrail if the first write was still retrying.

## Watchlist Limitations

- **Jellyfin Favorites watchlist sync is disabled by design** (`SupportsWatchlist: false`).
- **Plex and Silo** watchlists import pending titles using the compatible trackers already enabled in **Sync Routing**.
- Turning on `WatchlistSync` inherits dynamic routing without overwriting your `watchlist_policies` table.

## Community Mapping (AniBridge v3) Gaps

- **AniDB is kept intentionally** as the hub key in AniBridge v3 (`anidb:ID:R` / `anidb:ID:S`). Removing it would break most community season/special mappings.
- Some donghua/anime specials are incomplete in upstream AniBridge (for example, *Lord of Mysteries* `S00E01–E17` *Old Neil* shorts have no AniList/MAL entries, and *Chibi Theatre* `anilist:206875` / `mal:62286` is not yet linked to `tvdb_show:464419:s0`). Use [Overrides & AniBridge v3 JSON](/dango-docs/dango/overrides/) with `skip` or custom blocks to handle these cleanly.

## Adult Privacy Policy

When **Keep adult anime/reading on AniList only** is enabled:

- If a work cannot be verified in AniList/catalog or is marked adult without a permitted route, the task resolves as `outbox.ErrSuperseded` instead of leaking to MAL, Trakt, or Simkl or burning 5 retries into DLQ.

## Ratings & Bounds

- Sending rating `0` or an empty score **deletes/unrates** the entry on the tracker — Dango never sends score `0`.
- If a catalog knows `TotalEpisodes` / `TotalChapters` and incoming progress exceeds it, the event is suppressed cleanly (`outbox.ErrSuperseded`). On MyAnimeList, Dango refreshes live catalog metadata first when the cached count was lower.
- Explicit catalog IDs (`mal_id`, `anilist_id`, `tvdb_id`, `tmdb_id`, `imdb_id`) **never fall back to fuzzy title matching** when the ID is missing from the local mapping index.
