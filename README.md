# TKW Gourmet Food Labs

The TKW Gourmet Food Labs website is a React and Vite application for showcasing Chef TKW’s meal-kit concepts, menu, production plans, and pre-order pages.

## Live website

https://tkwlabs.github.io/TKW-FOOD-LABS/

## Development

Requirements: Node.js and npm.

```bash
npm install --legacy-peer-deps
npm run dev
```

The development server uses port 3000.

## Production build

```bash
npm run build
npm run preview
```

The generated website is created in the `dist` folder.

## Deployment

A push to the `main` branch automatically builds and deploys the website through GitHub Actions.

## Main folders

- `src/` — React application, components, data, and services
- `src/assets/images/` — images imported by application code
- `public/` — public files and images available at the website URL
- `.github/workflows/` — GitHub Pages deployment configuration
