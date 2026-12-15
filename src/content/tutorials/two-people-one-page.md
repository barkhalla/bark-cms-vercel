---
title: Two people, one page
summary: Bark shows who else has a page open, and never lets one save quietly overwrite another.
order: 5
level: Everyday
---
Open a guide while someone else has it open, and Bark says so above the form: "Ana is also editing this entry." The lists and the start page show it too, so you can see at a glance where people are working.

## When both of you save

Every form carries the version of the file it was opened with. If the file changed since then, because someone else saved first, your save is stopped instead of overwriting theirs. Bark tells you who changed it and keeps your text in the form, so you can copy what you need, open the latest version and add it there.

## Where this is kept

On Netlify, Bark keeps the "who is here" notes in Netlify's own storage. On Vercel and AWS Amplify it keeps them in the site's file bucket, encrypted, so a public bucket shows nobody's name.
