# Dango & Kodango Documentation

Static documentation site for **Dango** and **Kodango**, built with [Astro Starlight](https://starlight.astro.build/).

## Local Development

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4321`.

## Production Build

```sh
npm run build
```

Static output is generated in `dist/`.

## Deployment

- **Cloudflare Pages:** Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** `.github/workflows/docs.yml` builds and publishes `dist/` on every push to `main`.
