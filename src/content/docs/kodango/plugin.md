---
title: "Kodango KOReader Plugin"
---

The Kodango plugin (`dango.koplugin`) tracks manga, comic, and light novel chapter progress inside **KOReader** and sends it to Dango's unified `/api/v1/scrobble` endpoint.

## Installation & Upgrade

1. Download the plugin ZIP and copy the complete `dango.koplugin` folder into `koreader/plugins/`.
2. Restart KOReader.
3. In Dango, open **Connections → API Access** (or **Profile → API Access Tokens**) and click **Pair with PIN** to generate a single-use 6-digit PIN (valid for 5 minutes).
4. In KOReader, open **Tools → Kodango → Pair with PIN**, enter your Dango base URL and the 6-digit PIN, and tap **Pair**. *(Manual paste of a Personal API Token `dango_tok_...` remains available under **Tools → Kodango → Server & API token**.)*

:::tip[Keep the `dango.koplugin` directory name]
Upgrading in place preserves `settings/dango.lua`, saved exclusions, and any queued offline progress.
:::

## Key Features

- **Durable Offline Queue:** Chapters are written to the queue *before* advancing the book's watermark. Rejected, partial, or offline deliveries never disappear.
- **Auto-Sync Debouncing:** Rapid chapter completions are debounced (5 seconds) and include an RFC 3339 `read_at` timestamp; closing the book flushes pending syncs cleanly.
- **Localization:** Follows KOReader's UI language for **English**, **Spanish (`es`)**, and **Catalan (`ca`)**.
- **Legacy Endpoint Compatibility:** Uses `/api/v1/scrobble` by default while continuing to accept explicitly configured legacy `/api/v1/scrobble/reading` URLs.
