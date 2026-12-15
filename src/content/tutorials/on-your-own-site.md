---
title: Bark on your own site
summary: One command sets it up. It runs on Netlify, Vercel and AWS Amplify, next to the site you already have.
order: 7
level: Setup
cover: /media/phones.webp
---
In the root of your site, run:

```bash
npx github:barkhalla/bark-cms init
```

It asks a few questions, then:

1. writes a starter `bark.config.yml` from the Markdown it finds,
2. adds Bark to `package.json`, with `npm run cms` to edit on your computer and `bark build` after your site's build,
3. opens GitHub with a sign-in app filled in: you click **Create GitHub App** and install it on the repository,
4. hands you the variables for your host. Secrets are never written to a file.

## Your site doesn't change

Bark never touches your site's code. Your site reads Markdown at build time, as it did before. `bark build` adds the CMS under `/admin` (or `/studio`, or any path), and everything else stays yours.

## One site, two hosts

This guide is published twice, from two repositories with the same files: one on Netlify and one on Vercel. The only difference is the build line. On Netlify:

```bash
node build.mjs && bark build --base /admin --out dist/admin --content src/content
```

On Vercel:

```bash
node build.mjs && bark build --base /admin --static dist --content src/content
```

Bark notices the host it builds on. `bark init` writes the right line for you.
