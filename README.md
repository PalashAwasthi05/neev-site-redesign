# Neev site redesign

The Neev marketing site, built with React, TypeScript, and Vite. It includes the Solutions and Content Suite pages, case studies, articles, and the animated navigation.

[Open the live design preview](https://neev-site-design-review.gardenporcupine16.chatgpt.site/)

## Run locally

Use Node.js 22 and npm. From the repository directory, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The preview runs without credentials. To connect the optional HubSpot contact form, set `VITE_HUBSPOT_PORTALID` and `VITE_HUBSPOT_FORMID` in a local `.env` file.

## Build for hosting

```sh
npm run build
npm run preview
```

The build writes static pages and assets to `dist/`. Paths such as `/content-suite-in-sap/` have their own HTML entry points.

## Where to edit

- `src/components/Navigation.tsx` and `src/styles/navigation.css` define the menus and their transitions.
- `src/pages/` contains page layouts. Shared illustrations and interactions live in `src/components/` and `src/hooks/`.
- `src/assets/` and `public/` contain the images, logos, and downloadable assets used by the site.
