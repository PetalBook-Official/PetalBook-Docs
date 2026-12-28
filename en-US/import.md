---
title: Import Markdown
---

[简体中文](../zh-CN/import.md)

This page explains how to bring existing Markdown files in as pages.

Markdown files are text files that mark formatting with simple symbols, and many note-taking apps can export them.

You need permission to edit the space, and a connection. You cannot import into a read-only space.

**An import cannot be undone.** Pages you did not want can only be deleted. In a shared space, other members see the imported pages. Existing pages are not replaced, so importing the same files again creates duplicates.

## Import files

1. Open the “Import Markdown” page:
   - **Computer**: press the “Import Markdown” icon beside “Folders” in the sidebar. The folder you have open is filled in under “Import into folder”.
   - **Phone**: press “Me” in the bottom bar and choose “Import Markdown”.
   - You can also press “Import Markdown” under “Import & export” in “Space settings”.
2. Press “choose files” or drag files in. Choose several .md or .markdown files, or one .zip on its own.
3. To put the pages in a folder, fill in “Import into folder”. Leave it empty for the top level. A folder that does not exist is created.
4. Press “Start import”. When it finishes, press “View pages”, or “Open the folder” if you named one.

## Import folders and images

To keep folders, or to bring images and attachments, compress the notes and those files into one .zip. A file that a page refers to by a relative path becomes an attachment of that page. When you choose .md files on their own, the local images they refer to are not imported.

Not imported: other files that no page refers to, and hidden files and folders (names starting with a dot).

## How titles, tags, and links are handled

- **Title**: the title in the property block at the top of the file, else a level-1 heading on the first line of the body, else the file name.
- **Tags and other properties**: properties between the `---` lines at the top of the file, such as tags, are kept. A block that cannot be read stays in the body as it is.
- **Links**: links between pages exported from PetalBook and imported together keep working. Other links to Markdown files stay as written and may break. To find broken links, press “See the problems” under “Space settings” > “General”.

## Import from another note-taking app

Export your notes as Markdown from the other app, compress them with their images into a .zip, and import it as above. There is no conversion for particular apps. Syntax specific to another app, such as `[[Page name]]`, stays as it is.

A folder zip exported from PetalBook contains a top folder with the same name, which becomes a folder when imported. Imported pages are new pages and do not bring their earlier versions.

## Some content was not imported

When the import finishes, check “Not imported”, which lists each file and the reason (the reasons are in English). Common reasons are that a file is over a size limit, is not UTF-8 text, or is not referred to by any page. After fixing the problem, import only those items to avoid duplicates.

## Size limits and interrupted imports

| Item | Default limit |
| --- | --- |
| One .zip | 100 MB |
| A .zip after unpacking | 400 MB and 20,000 entries |
| One Markdown file | 8 MB |
| One attachment | 10 MB, see [Images and attachments](attachments.md) |

An import that would exceed the usage limit of the space is refused, see [Spaces](spaces.md). If a file in a .zip is over a limit, that file may be skipped or the whole .zip may be refused. The message says which.

Stay on the page while importing. If the import is interrupted, imported pages are kept, and the file being sent may or may not have been imported. Check the pages in the space before you import again.

Related pages: [Export and print](export.md), [Images and attachments](attachments.md), [Organize pages](organize.md).
