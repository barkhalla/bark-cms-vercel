---
title: Writing without Markdown
summary: The text field looks like a page, with a toolbar. The file underneath stays plain Markdown.
order: 2
level: First steps
---
A **Text** field shows formatted text: headings, bold and italic, links, quotes and lists. The toolbar above it has a button for each, and the usual shortcuts work too.

## What ends up in the file

Underneath, the field is Markdown, the same text your site reads at build time. A heading is a line that starts with `##`, a list item starts with `-`, and a link is `[words](address)`. You don't need to know that to write, but it's why the files stay readable on GitHub and in any editor.

Bark only rewrites what you changed. Open an entry, fix one typo and save: the commit shows that one line, not the whole file written out again in a slightly different style.

## Short texts

Some fields are one line, like the title and the summary of this guide. Those are plain text, without formatting.
