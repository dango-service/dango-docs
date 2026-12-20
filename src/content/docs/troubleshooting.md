---
title: "Troubleshooting"
---

Common issues when self-hosting Dango or connecting clients such as Plex, Jellyfin, Silo, or Kodango.

## Web UI & Upgrades

### Old UI appears after upgrading Dango
Dango serves `app.js` and locale files with `Cache-Control: no-cache`, while browsers may still cache `index.html`.
- Perform a hard refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`) or open Dango in an incognito window to confirm.

### Cannot change settings using an API token (`403 Forbidden`)
In production (`DANGO_DEV_MODE=false`), personal API tokens (`dango_tok_...`) are scoped to scrobbling and allowed read endpoints. Sign in to the web UI with your account session to modify sync rules, routing, connections, or overrides.

## Connections & OAuth

### OAuth `redirect_uri: Invalid URL` (Trakt / AniList / MAL)
The Redirect URI registered in the tracker's developer portal must match the exact Redirect URI saved in Dango **Connections** (including scheme, port, and trailing slash). Update it in both places and reconnect the account.

### Connection test fails or times out
- Confirm the container running Dango can reach the target server or tracker URL over your Docker network.
- Verify the API token or OAuth session has not been revoked or expired.
- Check Dango logs for HTTP `401` (invalid/expired credentials) or `429` (rate limiting).

## Sync Queue & Timeline

### Items stuck in Needs Review
Dango sends an event to **Needs Review** whenever an external ID cannot be mapped safely or metadata is ambiguous. It never guesses:
- Verify the source ID and target tracker ID match the exact same work (and edition, e.g. manga vs. light novel).
- For multi-season differences or uncataloged specials (`S00`), create a rule under **Overrides** (either mapping the block or marking it **Ignore / Skip**).

### Duplicate or conflicting history events on Trakt
If a media server emits two close playback/completion events for the same episode, Trakt's history may change before the first unconfirmed write finishes retrying. Dango pauses with a conflict error rather than guessing or duplicating plays:
- Open Trakt and check whether the episode is already marked watched.
- If it is already watched, click **Dismiss** in the failed queue.
- Check that no other scrobbler is writing to the same Trakt account at the same time.

### Progress was not written after `202 Accepted`
`202 Accepted` only confirms that `/api/v1/scrobble` accepted and queued the event. Local **Library** progress only updates after **at least one tracker confirms** the write. Check the **Timeline** or **Queue** tab to see the tracker's response.

## Overrides & Mappings

### Uncataloged specials (`S00`) keep appearing in Review Queue
Some provider specials (such as promotional mini-shorts or recap extras) do not have a standalone entry on AniList or MyAnimeList. Add a personal override for that source ID with season `0` and set those episode numbers to **Ignore / Skip** (or import a JSON snippet containing `"skip"`).

### Automatic match picked the wrong title
You can inspect or clear cached title matches from **Overrides → Auto cache**. To permanently pin the right entry, add a personal override — personal overrides always take priority over community mappings and the automatic match cache.

## Reading & Kodango

### Paired IDs (`anilist_id` + `mal_id`) rejected as unconfirmed
When both IDs are sent together, Dango checks that they refer to the same work and format. Make sure the `mal_id` was not accidentally pasted into the `anilist_id` field and that both IDs belong to the same edition (manga vs. light novel).

### Reading progress stays queued on the e-reader
Kodango keeps a durable offline queue and only clears entries after Dango accepts them. Verify the server base URL, personal API token, and that the book does not match an active exclusion rule in **Tools → Kodango**.
