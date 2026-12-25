---
title: "API & Scrobble Reference"
---

This reference lives outside the main `dango` repository as the public API guide.

## Authentication

Create a Personal API Token (`dango_tok_...`) in the Dango web UI. Pass it as:

```http
Authorization: Bearer dango_tok_your_token_here
```

Or via `X-API-Key: dango_tok_your_token_here`.

### Device Pairing via 6-Digit PIN

To avoid typing long API keys on e-readers, Dango supports single-use 6-digit PIN pairing (5-minute TTL, rate limited to 5 claims/minute per IP):

| Method & Path | Auth | Purpose |
| :--- | :--- | :--- |
| `POST /api/v1/user/tokens/pin` | Session Auth Only | Generates a single-use 6-digit pairing PIN (`{"name": "KOReader"}`). Returns `pin`, `name`, `expires_at`, and `expires_in` (`300`). |
| `POST /api/v1/auth/pin/claim` | Public (PIN in body) | Atomically exchanges `{"pin": "123456", "name": "KOReader"}` (spaces/hyphens stripped) for a new `dango_tok_...` token scoped to the PIN owner. Ignores ambient cookies or stale `Authorization` headers. |

:::caution[Token Permissions]
In production (`DANGO_DEV_MODE=false`), Personal API Tokens **cannot** modify settings, routing, connections, rating policies, or overrides (`403 Forbidden`). They are intended strictly for scrobbling, reading webhooks, and allowed read endpoints.
:::

## `POST /api/v1/scrobble`

Unified endpoint for video and reading events (also available as legacy aliases `/api/v1/scrobble/reading`, `/api/v1/webhook/reading`, `/api/v1/webhooks/reading`).

### Reading Payload Example

```json
{
  "title": "Lord of Mysteries",
  "media_type": "novel",
  "chapter": 323,
  "volume": 17,
  "chapter_scheme": "absolute",
  "read_at": "2026-12-18T13:17:59Z",
  "identifiers": {
    "mal_id": 162032
  }
}
```

### Video Payload Example

```json
{
  "title": "Frieren: Beyond Journey's End",
  "media_type": "anime",
  "season": 1,
  "episode": 5,
  "identifiers": {
    "tvdb_id": "424536"
  }
}
```

### Anime Movie / Standalone OVA Payload Example

To route standalone anime films and OVAs to AniList and MyAnimeList, send `media_type: "anime"` with `video_format: "movie"`, `season: 1`, and `episode: 1`. Optional `occurrence_id` values must be at most **256 UTF-8 bytes** without control characters.

```json
{
  "title": "Look Back",
  "media_type": "anime",
  "video_format": "movie",
  "season": 1,
  "episode": 1,
  "occurrence_id": "mpv:1766700000:Look Back (2024).mkv",
  "identifiers": {
    "anilist_id": 174788
  }
}
```

### Key Response Codes

| Status | Meaning |
| :--- | :--- |
| `202 Accepted` | Check the JSON `status` field: `"queued"` (accepted and queued to eligible trackers), `"unchanged"` (idempotent duplicate already accepted/covered — clients should treat this as complete and clear it from their queue), or `"partial"` (at least one tracker failed to enqueue — retry). Local library updates occur only after tracker confirmation. |
| `400 Bad Request` | Missing title, missing/ambiguous `media_type`, or missing valid catalog identifier. |
| `403 Forbidden` | Personal API Token tried to access a session-only configuration endpoint. |
| `409 Conflict` | Requested trackers are not enabled in Sync Routing for this token/media type, or duplicate `occurrence_id` conflict. |
| `422 Unprocessable Entity` | Fractional video episode, invalid/conflicting catalog ID, or unsupported `volume_local` chapter coordinate. |

## Overrides Endpoints (Session Auth Only)

| Method & Path | Purpose |
| :--- | :--- |
| `GET /api/v1/overrides` | List personal override rules (API token read allowed). |
| `POST /api/v1/overrides` | Create single, multi-tracker (`targets[]`), multi-block (`blocks[]`), or `skip` rule. |
| `PUT /api/v1/overrides` | Update an existing rule by `id`. |
| `DELETE /api/v1/overrides` | Delete one rule by `id` or clear all with `{"all": true}`. |
| `POST /api/v1/overrides/import` | Import AniBridge v3 JSON (`{"data": ..., "preview": bool, "replace": bool}`). |
| `GET /api/v1/overrides/export` | Export personal rules as AniBridge v3 JSON and structured rule list. |
| `GET /api/v1/overrides/cache` | List cached automatic identity resolutions (`automatic_identity_cache`). |
| `DELETE /api/v1/overrides/cache` | Remove one cached identity (`{"id": "..."}`) or clear all (`{"all": true}`). |
