---
title: "Backups, Live Logs & Updates"
---

Operational tools built into Dango's web UI so you can maintain your instance without SSH access.

## Database Backups (`Settings → System & Security`)

Dango creates consistent SQLite WAL snapshots using `VACUUM INTO` and wraps them in a `.zip` archive with a SHA-256 `manifest.json`.

- **Core backup (`dango.db`):** Users, tokens, encrypted OAuth credentials, sync settings, routing, library entries, outbox, undo snapshots, and overrides.
- **Full backup (optional checkbox):** Also includes `mappings.db` and `catalog_cache.db`.
- **Upload & Restore `.zip`:** Validates the manifest, checksums, and SQLite headers before touching disk. Dango creates an automatic `pre-restore-*.zip` safety snapshot, serializes restores with a lock, pauses outbox processing, closes active SQLite handles (`dango.db` and `catalog_cache.db`), and swaps databases using unique temporary files with rollback on partial failure. Once swapped, non-health HTTP requests return `503 Service Unavailable` (and concurrent restores return `409 Conflict`) until you restart the container/daemon so the restored files open cleanly.

## Live Logs via SSE (`Logs` tab)

Opening the **Logs** tab loads the recent ring buffer from `GET /api/v1/logs` and immediately opens a Server-Sent Events stream (`GET /api/v1/logs/stream`).

- New daemon lines appear in real time like `tail -f` with zero manual refreshes.
- Leaving the **Logs** tab closes the stream automatically.
- Slow browser tabs never block the sync engine.
- Access is restricted to authenticated **admin** web sessions (`403` for members and API tokens in production).

## Update Checker (`Settings → About`)

- Compares the running version against the latest GitHub release (`GET /api/v1/system/update`).
- Results are cached for **12 hours** (with a 30-second cooldown on manual **Check for updates** clicks).
- Only checks when an admin opens **About** or clicks **Check for updates**; nothing runs automatically in the background.

## Per-User Theme & Language

Theme and UI language (`en`, `es`, `ca`) are stored **per account** in SQLite (`PUT /api/v1/user/preferences`) and returned by `GET /api/v1/auth/me`. Logging out and signing in as another user never overwrites the other user's theme or language.
