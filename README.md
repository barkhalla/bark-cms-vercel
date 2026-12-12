# Bark CMS on Vercel

A test site for Bark 0.4.0 (spec 037): a static site on Vercel with Bark at `/admin`.

```
src/content/   the content: bark.config.yml and Markdown (Bark edits these)
build.mjs      the site: reads src/content, writes dist/ (knows nothing about Bark)
```

`npm run build` builds the site, then `bark build` writes `.vercel/output`: the site's files, Bark's files under `/admin`, and one function for `/admin` and `/admin/*`.

## Setting it up on Vercel

1. Import this repository in Vercel. `vercel.json` sets the build; leave Framework Preset as "Other".
2. Create a GitHub App for sign-in, with the callback URL `https://<your-vercel-domain>/admin/auth/callback`, set to install on **Any account** (GitHub lets only the owner sign in with a private app), and install it on this repository ([Bark's docs](https://github.com/barkhalla/bark-cms/blob/feat/hosts/docs/deploying.md#github-sign-in-on-any-host)).
3. In Vercel → Settings → Environment Variables:

   | Variable | Value |
   |---|---|
   | `GITHUB_REPO` | `barkhalla/bark-cms-vercel` |
   | `GITHUB_BRANCH` | `main` |
   | `GITHUB_CONTENT_DIR` | `src/content` |
   | `GITHUB_CLIENT_ID` | from the GitHub App |
   | `GITHUB_CLIENT_SECRET` | from the GitHub App (sensitive) |
   | `SESSION_SECRET` | `openssl rand -base64 32` (sensitive) |

4. Redeploy, then open `/admin`.

Locally: `npm install`, then `npm run cms` edits `src/content` at http://localhost:5173.
