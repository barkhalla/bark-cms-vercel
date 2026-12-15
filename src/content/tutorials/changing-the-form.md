---
title: Changing the form
summary: Admins add fields, choices and whole collections in Settings, without touching code.
order: 6
level: Setup
---
Everything Bark knows about this site's content is one file, `bark.config.yml`, next to the content. It names the collections (here: Guides and Pages), their folders and their fields. Admins change it in **Settings**.

## Adding a field

Open **Settings**, choose the collection and add a field: short or long text, a date, a yes/no box, a choice, a picture, a number, a link to another entry, a group or a list of items. Give it a label for the form and a key for the file. The next time anyone opens an entry, the field is there.

Your site still has to show the new field. Bark writes it into the files; the site decides what to do with it.

## Edit as text

**Edit as text** shows the configuration as YAML. Either way, Bark checks it before saving and never writes a configuration that wouldn't work.

Renaming a field's key rewrites the existing entries, and changing a collection's folder moves its files, so nothing is left behind.
