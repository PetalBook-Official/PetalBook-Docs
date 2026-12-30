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

If something in a .zip was left out, “Not imported” appears under the result, with the number of files. Each entry gives the name of the file and the reason. The first five are shown; press “View all …” for the others. At most 200 files are named, and the rest are counted. Hidden files and folders are not listed, and neither are files whose names are not stored in UTF-8 in the .zip. If pages are missing without an entry, make the .zip again with a program that stores names in UTF-8.

If none of the Markdown files in a .zip can be imported, nothing is imported, and a message appears instead of this list.

If an entry also says “Referenced in …”, that page was imported, but its link to the file does not open. Only the first page that refers to the file is named; others may have the same link.

| Reason | What you can do |
| --- | --- |
| “File type not allowed” | The space does not take files of this type. Save the file as an allowed type, or ask an administrator. See [Which files you can add](attachments.md#which-files-you-can-add) |
| “Content and extension differ” | Give the file the extension that matches its content, or save it again in the right format |
| “File over …” | Make the attachment smaller or split it, or ask an administrator about the limit |
| “The file is empty” | An empty file cannot be an attachment. Check the original file |
| “No page refers to this file” | No imported page links to it in the form `[text](path)` or `![text](path)` with a relative path. If you need it, add it to a page |
| “Page over …” | Split the Markdown file into smaller ones |
| “The text is not encoded in UTF-8” | Open the Markdown file in a text editor and save it in UTF-8 |
| “The folder name cannot be used” | Rename the folder. A name cannot end with a dot, a space, or .md, contain characters such as : or ?, or be very long, and a folder at the top level of the space cannot be called “assets” |
| “Same path twice in the .zip; the first was used” | If you need the second file too, rename it |
| “Not a regular file” | This is, for example, a symbolic link. Put the file itself into the .zip |
| “Could not be imported” | The reason is not known to this version of the app. Check the file and try again |

**For an attachment**, open the page named in the entry, [add the file there](attachments.md#add-images-and-attachments), and remove the old link. **For a Markdown file**, import only that file again, in a .zip with its images if it has any. Keep the same folders in the .zip, or the images are not found. If you import the whole .zip again, you get duplicates.

Before the import, a message such as “3 files will be left out” already tells you about types the space does not take. Press “Show files” to see them, and “Import without these files” to go on.

When you choose .md files on their own, there is no such list. If one of them cannot be imported, the import stops there, and a message gives the reason and, if some files were already imported, how many. Fix the file, press “Choose again”, and choose it and the files that were not imported.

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
