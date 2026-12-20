---
title: "Auto-Trakt Suggestions & Backfill"
---

## Suggest Episode Correspondences in Trakt (Auto-Trakt)

Some shows and anime use **different season structures** between Plex/Jellyfin (TVDB) and Trakt (for example, merged seasons or reordered cours). When **Suggest episode correspondences in Trakt** is enabled in **Settings → Series & Anime Matching**:

1. Dango compares episode titles, IDs, and air dates from your source server against Trakt's episode catalog.
2. When a discrepancy is detected, it creates a structured **Review Queue** suggestion showing:
   - The detected block (e.g., `S02E01–E03 → Trakt S01E13–E15`).
   - Verification badge (**Verified by ID**, **Partial verification**, **Structural hypothesis**, or **Unavailable**).
   - Evidence rows explaining why each episode matched (`matching episode ID`, `matching air date`, or `matching episode title`).
3. Nothing is applied automatically until you click **Accept correspondence** (or edit the range/season and apply). Accepting creates a personal override rule for that block.

:::note[Opt-in and Trakt-only]
Auto-Trakt suggestions are **disabled by default** and apply only to Trakt. They never guess or silently write merged-season episodes.
:::

## Mark Previous Episodes as Watched (Backfill)

Available in **Settings → Series & Anime Matching** (disabled by default):

- **What it does:** When syncing episode `N` (e.g., episode `5`) to **Simkl** or **Trakt** for the first time, Dango also marks earlier episodes (`1` through `N-1`) in the same season or anime entry as watched.
- **Safety:** Already-watched episodes are skipped rather than duplicated or treated as errors.
- **When it does not apply:** Backfill does not expand historical `history-batch` snapshots or `S00` specials.
