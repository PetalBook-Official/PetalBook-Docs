---
title: Public pages
draft: true
---

[简体中文](../zh-CN/public-pages.md)

Public pages let anyone read the pages you choose without signing in, for example a handbook, instructions, or articles.

Visitors see only the pages you make public, and never drafts.

You must be an owner of the space, or have a role that includes managing the space and its members. By default, administrators do not allow publishing; then “Publishing” is not shown in “Space settings”.

## Set up publishing for a space

1. Open “Space settings” > “Publishing”. For where to find “Space settings”, see [Spaces](spaces.md).
2. Turn on “Serve public pages from this server”. The settings below appear once it is on.
3. Enter “The space’s public name” (1 to 63 lowercase letters, digits, or “-”). It determines the public address and must be unique on the server.
4. If needed, set “Public title”, “Home page” (by default the list of public pages), “Header fields shown”, and “Group the list by folder”.
5. Press “Save”.

After you change the public name, the old address no longer works.

## Make a page public

**Note**: anyone who has the address can then read the page and the files it uses, and can pass the address on. Every version saved later appears on the public page, including versions saved automatically. See [Write your first page](getting-started.md#saving).

1. Open the page and press “Share” at the top right. On a phone it may show only an icon, or you can choose “Share…” in “More actions” (⋯) at the top right.
2. Under “General access”, choose “Anyone with the link”, then press “Turn on link”.
3. Turn on “Also show on the space’s public site”, then press “Show”.
4. The “Public address” appears below the switch. Press “Copy link” to copy it.

Public pages carry a globe icon in lists. “Public pages” under “Publishing” lists all public pages of the space.

## What visitors can see

- The title, body, cover, and time of the last change of a page, and the attachments these pages use.
- Properties appear only if listed in “Header fields shown”; folders appear only if “Group the list by folder” is on.
- A link to a page that is not public appears as plain text and cannot be opened.
- HTML written directly in a page is left out.
- Visitors cannot see history, editors, or members.

## Let search engines index the pages

By default, search engines are asked not to index. Under “Publishing”, turn on “Let search engines index the pages” and press “Save”. After you unpublish a page, search results may keep what was indexed for some time.

## Publish to GitHub Pages

Public pages can also be pushed to a GitHub repository as a static site. This is available only if administrators allow it.

1. On GitHub, prepare a repository for the site only (not the one the space syncs with) and give it a first commit, such as a README.
2. Under “Settings” > “Connected accounts”, install the GitHub App or connect your account.
3. Under “Publishing”, turn on “Publish to GitHub Pages” and follow the steps to fill in the repository, the branch (gh-pages by default), and an optional custom domain.
4. Press “Check and save”.

The status is shown on the same page, and “Publish now” pushes at once. **Pages and attachments pushed to GitHub stay readable in the history of that branch, even after you unpublish or remove them.**

## Unpublish pages

- **One page**: open “Share” and change “General access” to “Only people with access”. The page leaves the public site and the link stops working.
- **Remove from the public site only**: turn off “Also show on the space’s public site”, or choose “Unpublish” in the ⋯ menu of its row under “Public pages”. **The general access of the page then stays “Anyone with the link”, so those who have the link can still read it.** To take access back completely, use the previous method.
- **The whole space**: turn off “Serve public pages from this server” and press “Save”. The public address stops working at once, and the marks on the pages are kept. If you publish to GitHub Pages, turn off its switch too.

Deleting a page, or moving it out of the space, also ends its publication.

## You cannot make a page public

- “Publishing” or “Also show on the space’s public site” is missing: administrators do not allow it, publishing is not turned on for the space, or the general access of the page is not yet “Anyone with the link”.
- You cannot choose “Anyone with the link”: you do not have permission to manage the space, or an administrator has limited sharing.
- The space is read only: see [Usage and limits](usage.md#when-you-exceed-the-disk-or-page-limit).
- The page contains words that are not allowed: change them, then make the page public. If it is already public, visitors do not see it until it passes; after changing it, you can press “Check again” in “Share”.
- An administrator took the public pages of the space down: nothing is public until this is lifted, and the reason is shown under “Publishing”. For the rules, see [Content rules](content-rules.md).
- There are too many public pages, or they are too large (at most 10,000 pages and 200 MB per space): unpublish some first.

Related pages: [Sharing and members](sharing.md), [Roles and permissions](permissions.md), [Content rules](content-rules.md).
