---
title: "Installation & Docker"
---

## Docker Compose (Recommended)

Copy `.env.example` to `.env` and set a strong, stable `DANGO_SECRET_KEY`:

```yaml
services:
  dango:
    image: ghcr.io/dango-service/dango:0.1.0
    container_name: dango
    restart: unless-stopped
    ports:
      - "8787:8787"
    environment:
      - DANGO_PORT=8787
      - DANGO_DB_PATH=/data/dango.db
      - DANGO_DATA_DIR=/data
      - DANGO_SECRET_KEY=${DANGO_SECRET_KEY:?Set DANGO_SECRET_KEY in .env}
      - DANGO_DEV_MODE=false
      - DANGO_DEBUG=false
    volumes:
      - dango-data:/data

volumes:
  dango-data:
    driver: local
```

:::caution[Keep `DANGO_SECRET_KEY` constant]
OAuth credentials are encrypted at rest with AES-256-GCM using `DANGO_SECRET_KEY`. Changing it without re-encrypting the database prevents Dango from decrypting existing tracker tokens.
:::

## Building from Source

Requires Go 1.26+ with vendored dependencies (`CGO_ENABLED=0`):

```bash
CGO_ENABLED=0 go build -mod=vendor -trimpath -ldflags="-s -w -X main.version=0.1.0" -o dango ./cmd/dango
./dango -port 8787 -data ./data -db ./data/dango.db
```

## Environment Variables & Flags

| Flag | Environment Variable | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `-port` | `DANGO_PORT` | `8787` | HTTP server port |
| `-data` | `DANGO_DATA_DIR` | `./data` | Data root (`mappings.db`, `catalog_cache.db`, backups) |
| `-db` | `DANGO_DB_PATH` | `./dango.db` | Main SQLite database path |
| `-secret-key` | `DANGO_SECRET_KEY` | dev placeholder | AES-256-GCM encryption key |
| `-dev-mode` | `DANGO_DEV_MODE` | `false` | Relaxes API token mutation blocks (testing only) |
| `-debug` | `DANGO_DEBUG` | `false` | Verbose console logging |

:::danger[Production Security (`DANGO_DEV_MODE=false`)]
Never enable `DANGO_DEV_MODE=true` in production. When disabled (the default), personal API tokens (`dango_tok_...`) receive `403 Forbidden` if they attempt to modify sync settings, routing, overrides, connections, or policies. Only an authenticated web session can change configuration.
:::

