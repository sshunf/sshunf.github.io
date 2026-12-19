# Shun’s portfolio

A static portfolio built with React, TypeScript, Vite, Tailwind CSS, and Lucide React.

## Local development

Use Node.js 26 and npm. If you use nvm, run `nvm install` and `nvm use` to select the version in `.nvmrc`.

```sh
npm ci
npm run dev
```

Run `npm run lint` to check the source and `npm run build` to type-check and generate the production site in `dist/`. Run `npm run preview` to serve the production build locally.

The homepage lives in `src/App.tsx`, and `src/index.css` loads Tailwind.

## Deployment

In the repository settings, go to **Pages → Build and deployment** and set **Source** to **GitHub Actions**.

On pushes to `main`, the workflow installs locked dependencies, runs ESLint and the production build, and deploys `dist/` to [sshunf.github.io](https://sshunf.github.io/). The workflow can also be run from the **Actions** tab on `main`.
