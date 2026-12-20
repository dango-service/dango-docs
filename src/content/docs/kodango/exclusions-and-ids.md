---
title: "Exclusions & ID Priority"
---

## Folder & Work Exclusions

Kodango lets you exclude specific folders or works from syncing without affecting unrelated items in the queue:

- **Folder rules** match normalized path boundaries.
- **Work rules** match catalog IDs without contradictions within the same media type (works without IDs use exact normalized titles).
- Matching queued chapters remain **paused** until the exclusion is removed, while unrelated books continue to dispatch normally.

## Explicit Catalog ID Priority

Kodango extracts IDs from sidecars (`dango.json`, `<book>.json`, `<book>.nfo`), `ComicInfo.xml`, `content.opf`, document properties, and filename tags such as `[mal=129988]` or `[al=133484]`.

- **Exact word boundaries:** Identifier matching uses Lua frontier boundaries (`%f[%w_]`) so tags like `mal_id=108187` are never misread as `al_id=108187`.
- **No title overwrite on explicit IDs:** When a reading or video client provides an explicit catalog ID (`mal_id`, `anilist_id`, `tvdb_id`, `tmdb_id`, `imdb_id`), Dango never falls back to fuzzy title matching if that ID is missing from local mappings.
- **Reading pairs (`reading-pair:<al>:<mal>`):** Both IDs must refer to the same confirmed edition across AniList and MAL; otherwise Dango sends the event to the **Review Queue** rather than guessing or writing to the wrong entry.
