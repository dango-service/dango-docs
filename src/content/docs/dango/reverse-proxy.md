---
title: "Reverse Proxy & Base Path"
---

Dango can run either on its own subdomain (`https://dango.example.com`) or under a subpath (`https://example.com/dango/`) using `DANGO_BASE_PATH` (or the `-base-path` CLI flag).

## Subpath Environment Variable

```yaml
services:
  dango:
    image: ghcr.io/dango-service/dango:latest
    environment:
      - DANGO_BASE_PATH=/dango
      - DANGO_SECRET_KEY=replace-with-a-long-random-secret
```

When `DANGO_BASE_PATH=/dango` is set:
- Requests to `/dango` redirect (`308`) to `/dango/`.
- Requests outside `/dango/` return `404`.
- Dango injects `<meta name="dango-base-path" content="/dango">` and `<base href="/dango/">` into HTML pages so relative assets, `fetch("/api/...")`, and live SSE logs (`EventSource`) all route automatically through the prefix.
- Update your tracker OAuth Redirect URIs to include `/dango` (for example `https://example.com/dango/api/v1/integrations/oauth-callback`).

---

## Nginx

Important: disable buffering on `/api/v1/logs/stream` so live SSE logs flush immediately.

```nginx
location /dango/ {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;

    # Required for live SSE logs
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 3600s;
}
```

## Caddy

```txt
example.com {
    handle /dango* {
        reverse_proxy 127.0.0.1:8787 {
            flush_interval -1
        }
    }
}
```

## Traefik (Docker Labels)

```yaml
labels:
  - "traefik.enable=true"
  - "traefik.http.routers.dango.rule=Host(`example.com`) && PathPrefix(`/dango`)"
  - "traefik.http.routers.dango.entrypoints=websecure"
  - "traefik.http.routers.dango.tls.certresolver=letsencrypt"
  - "traefik.http.services.dango.loadbalancer.server.port=8787"
```

:::tip[Subdomain deployments]
If you serve Dango on `https://dango.example.com`, leave `DANGO_BASE_PATH` empty and proxy `/` directly to `http://127.0.0.1:8787`.
:::
