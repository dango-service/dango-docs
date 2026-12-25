---
title: "Configuration Guide (Step by Step)"
---

Follow this 3-stage flow to connect your trackers, connect your media servers or e-reader, and verify live syncing.

:::tip[Single OAuth Callback URL for All Trackers]
Every tracker uses the **exact same** Redirect URI shown inside its **Connections** form in Dango:

```text
<YOUR_DANGO_URL>/api/v1/integrations/oauth-callback
```

Examples:
- Local LAN: `http://192.168.1.50:8787/api/v1/integrations/oauth-callback`
- Subdomain proxy: `https://dango.example.com/api/v1/integrations/oauth-callback`
- Subpath (`DANGO_BASE_PATH=/dango`): `https://example.com/dango/api/v1/integrations/oauth-callback`
:::

---

## Stage 1 — Connect Trackers

Open **Connections** in Dango to store your OAuth app credentials (encrypted at rest with `AES-256-GCM`).

![Dango Connections](/dango-docs/images/screenshots/connections.png)

### Required Credentials at a Glance

| Tracker | Auth Flow | Fields in Dango |
| :--- | :--- | :--- |
| **AniList** | OAuth Code | **Client ID** + **Client Secret** |
| **MyAnimeList** | OAuth PKCE | **Client ID** only *(no Client Secret)* |
| **Trakt.tv** | OAuth PKCE | **Client ID** only *(no Client Secret)* |
| **Simkl** | OAuth PKCE | **Client ID** only *(no Client Secret)* |

### AniList
1. Open [AniList Developer Settings](https://anilist.co/settings/developer) and click **Create New Client**.
2. Fill in the form:
   - **Name:** `Dango`
   - **Redirect URL:** `<YOUR_DANGO_URL>/api/v1/integrations/oauth-callback`
3. Copy both the **Client ID** and **Client Secret** into **Connections → AniList**.
4. Click **Save** and complete the authorization flow.
5. **Verify:** The card shows your AniList username and status `Active`.

### MyAnimeList
1. Open [MyAnimeList API Config](https://myanimelist.net/apiconfig) and click **Create ID**.
2. Fill in the form:
   - **App Name:** `Dango`
   - **App Type:** `other` *(uses OAuth PKCE — only the **Client ID** is required)*
   - **App Description:** `Personal media sync daemon`
   - **Homepage URL:** `<YOUR_DANGO_URL>`
   - **App Redirect URL:** `<YOUR_DANGO_URL>/api/v1/integrations/oauth-callback`
   - **Commercial / Non-Commercial:** `Non-Commercial`
   - **Name / Company Name:** `Personal`
   - **Purpose of Use:** `Hobbyist`
3. Copy the **Client ID** into **Connections → MyAnimeList** (no Client Secret needed).
4. Click **Save** and authorize.
5. **Verify:** Your MAL handle appears on the card and status turns `Active`.

### Trakt.tv
1. Open [Trakt OAuth Applications](https://trakt.tv/oauth/applications) and click **New Application**.
2. Fill in the form:
   - **Name:** `Dango`
   - **Redirect URI:** `<YOUR_DANGO_URL>/api/v1/integrations/oauth-callback`
3. Copy only the **Client ID** into **Connections → Trakt.tv** (no Client Secret field in Dango).
4. Click **Save** and authorize.

:::caution[Exact Redirect URI match]
Trakt rejects OAuth logins with `redirect_uri: Invalid URL` if the scheme (`http`/`https`), port, subpath, or trailing slash differs from the URL displayed in **Connections → Trakt.tv**.
:::

### Simkl
1. Open [Simkl Developer Apps](https://simkl.com/settings/developer/) and click **New App**.
2. Set:
   - **Name:** `Dango`
   - **Redirect URI:** `<YOUR_DANGO_URL>/api/v1/integrations/oauth-callback`
3. Copy only the **Client ID** into **Connections → Simkl** (no Client Secret field in Dango).
4. Click **Save** and authorize.

---

## Stage 2 — Connect Sources

### Plex Media Server
1. Open **Connections → Plex** in Dango and sign in with the Plex PIN flow (or enter your server URL & token manually).
2. Select your server and click **Save** — Dango generates your personal **Webhook URL** inside the Plex card.
3. *(Optional, Plex Pass)* Paste that generated URL into **Plex → Settings → Webhooks**.
4. Even without Plex Pass, Dango polls the Plex API using your configured interval and **Scrobble Progress Threshold** (default `85%`).

### Jellyfin
1. In Jellyfin, open **Dashboard → API Keys** and create a key named `Dango`.
2. In Dango **Connections → Jellyfin**, enter your **Server Host / URL** and **Jellyfin API Key**, then save.
3. Copy the generated **Webhook Target** shown in the Jellyfin card if you want instant webhook events.

:::note[Watchlist limitation]
Jellyfin Favorites watchlist sync is intentionally disabled (`SupportsWatchlist: false`). Playback progress, scans, and personal ratings are supported.
:::

### Silo
1. Open **Connections → Silo** in Dango and enter your **Server Host / URL** and **Silo API Key**.
2. Click **Test / Save**.
3. Silo emits completed plays and (when enabled) Plan to Watch items. **Silo does not send personal ratings to Dango.**

### Kodango (KOReader / CLI)
1. In Dango, open **Connections → API Access** (or **Profile → API Access Tokens**), optionally enter a device label (e.g. `KOReader`), and click **Pair with PIN** to generate a 6-digit single-use PIN (valid for 5 minutes).
2. In KOReader, open **Tools → Kodango → Pair with PIN**, enter `<YOUR_DANGO_URL>` and the 6-digit PIN, and tap **Pair**. *(Alternatively, generate a Personal API Token `dango_tok_...` and paste it manually under **Tools → Kodango → Server & API token**.)*
3. In **Sync Routing**, enable your reading destinations (AniList / MyAnimeList) for that token name.
4. See [Kodango Plugin](/dango-docs/kodango/plugin/) and [Kodango CLI](/dango-docs/kodango/cli/) for details.

---

## Stage 3 — Verify Everything Works

1. Open **Sync Routing** and confirm every source library and named API token points to the trackers you want.
2. Open **Logs** — Dango streams live daemon output over Server-Sent Events (`GET /api/v1/logs/stream`), so you see webhooks, polls, and tracker confirmations instantly like `tail -f`.
3. Trigger a small test play or chapter update and confirm it appears in **Timeline** with a `Synced` badge and a `Before → After` diff.
