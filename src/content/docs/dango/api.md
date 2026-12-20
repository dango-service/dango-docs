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

### Key Response Codes

| Status | Meaning |
| :--- | :--- |
| `202 Accepted` | Queued to eligible trackers (local library updates only after tracker confirmation). |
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
