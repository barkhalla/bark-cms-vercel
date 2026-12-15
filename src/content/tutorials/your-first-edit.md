---
title: Your first edit
summary: Sign in, change a sentence, save. What happens between the click and the live site.
order: 1
level: First steps
cover: /media/editor.webp
---
Bark lives at `/admin` on this site. Anyone can try it: **Try the CMS** at the top of this page opens a demo, where your changes are yours alone and never reach the site. To edit the real site, open `/admin` and click **Sign in with GitHub**. Bark asks GitHub who you are and what you may do in this site's repository:

- **Write** access on GitHub makes you an Editor: you change entries and Media.
- **Maintain** or **Admin** makes you an Admin, who also has Settings.
- With less, Bark doesn't let you in.

It asks again on every click, so someone removed from the repository is out on their next one.

## Change something

Pick **Guides** in the menu and open this one. Change a word in the text, and the bar above the form says **Unsaved changes**. Click **Save**: it shows **Saving…**, then **Saved**.

## What a save is

The save is a commit to the repository, made by you, with only the changed file in it. The host sees the commit and builds the site again, which takes about half a minute here. Open pages of the site reload by themselves once the new version is live, because this site has live reload switched on (Settings → Publishing).

Nothing else stores your content. If you stop using Bark tomorrow, the Markdown files are still there, in the same place, in plain text.
