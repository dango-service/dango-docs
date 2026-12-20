---
title: "Overrides & AniBridge v3 JSON"
---

Dango replaces rigid 1-to-1 episode rows with a **multi-block, multi-tracker override engine** that shares its expression parser directly with `mappings.db` (AniBridge v3).

![Overrides Page](/dango-docs/images/screenshots/overrides.png)

## Strict Resolution Priority

Every sync dispatcher (`anilist`, `mal`, `simkl`, `trakt`) evaluates rules in this exact order:

1. **Personal Overrides** — rules created in the Overrides UI, multi-block rules, `skip`/`ignore` rules, and imported JSON patches.
2. **Community Mappings** — `mappings.db` (AniBridge v3 dataset).
3. **Automatic Match Cache** — `automatic_identity_cache` (learned title matches stored separately so they never pollute your Overrides list or override community mappings).

You can inspect or clear the automatic match cache anytime via the **Auto cache** button on the Overrides page.

## Hybrid Editor (Simple + Advanced)

- **Simple mode (default):** pick Source → Action (**Map** or **Ignore / Skip**), check one or more target trackers (**AniList**, **MyAnimeList**, **Simkl**, **Trakt**), and enter a range such as `1-`, `1-12`, or `1,3,5-8`.
- **Advanced options (`+ Add block`):** expand to configure multiple independent blocks inside the same rule — for example, skipping recaps/shorts while redirecting individual `S00` specials to different OVA/movie IDs or seasons.

### Supported Expression Syntax

| Pattern | Meaning |
| :--- | :--- |
| `5` | Single episode/chapter |
| `1-12` | Closed range |
| `1-` | Open-ended range |
| `1,3,5-8` | Comma-separated discontinuous list |
| `22-26 -> 1\|5` | Positive ratio: 5 source episodes aggregate into 1 target episode |
| `1 -> 1-4\|-4` | Negative ratio: 1 long source episode spans 4 target episodes |
| `skip` / `ignore` | Suppress cleanly (`outbox.ErrSuperseded`) — never goes to Review Queue or DLQ |

## Import / Export AniBridge v3 JSON

![Overrides Hybrid Simple/Advanced Modal](/dango-docs/images/screenshots/overrides-modal-advanced.png)

![Overrides JSON Import / Export Modal](/dango-docs/images/screenshots/overrides-import-json.png)

Click **Import / Export JSON** to paste an AniBridge v3 snippet (with optional `"skip"` extensions), upload a `.json` file, run **Validate & Preview**, or export your current rules.

### Real Example: *Lord of Mysteries* (`tvdb_show:464419:s0`)

In the upstream AniBridge v3 dataset:

- `S00E18–E20` (*Tebie Pian* specials) are mapped to `anilist:199448` (`1-3`) and `mal:62276` (`1-3`).
- `S00E01–E17` (*Old Neil's Mysticism Class* / chibi shorts) have **no AniList/MAL link** in AniBridge (and *Old Neil* does not exist as a standalone entry on AniList or MAL).
- *Chibi Theatre* (*Guimi Zhi Zhu: Caidan*) **does** exist on AniList (`206875`) and MAL (`62286`), linked to each other, but not to TVDB `464419:s0`.

With a single JSON import, you can silence uncataloged shorts and map the specials cleanly:

```json
{
  "tvdb_show:464419:s0": {
    "anilist:199448": { "18-20": "1-3" },
    "mal:62276":      { "18-20": "1-3" },
    "skip": "1-17"
  }
}
```
