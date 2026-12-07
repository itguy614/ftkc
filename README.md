# Feed The Kids Columbus

Static marketing site for Feed The Kids Columbus, built with [Astro](https://astro.build) + TypeScript + Tailwind CSS.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Deployment

Deploys automatically to GitHub Pages (`wolfienet.com/ftkc`) via GitHub Actions on every push to `main`. See `.github/workflows/deploy.yml`.

The site is configured with `base: '/ftkc'` in `astro.config.mjs`. Any new internal link or asset reference must use the `url()` helper from `src/utils/paths.ts` rather than a raw `/path` string, or it will 404 under the subpath deployment.
