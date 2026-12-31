---
title: Export and print
---

[简体中文](../zh-CN/export.md)

This page explains how to download a page, a folder, or a whole space as files, and how to print.

By default, anyone who can read a space can export from it, except people who have it only by [its link](sharing.md#open-the-space-by-a-link). Administrators can limit this to those who manage the space, or allow nobody to export. If you may not export, the choices for folders and spaces are hidden, and “Send a copy” of a page only gives the reason. You then cannot print pages or save them as PDF either. Pages opened from “Shared with me” cannot be downloaded as files. Exporting requires a connection.

**An export holds content that has been saved as a version. It includes nobody’s drafts and no earlier versions.** Templates, the to-do list, and space settings are not included either. Before you export, you can press “Save version” on the pages concerned.

## Export a page

1. Open the page and press “Share” at the top right, or choose “Share…” in “More actions” (⋯).
2. Choose “Send a copy”, then “Markdown” (a text file) or “HTML” (a web page).
3. Press “Download”.

For a page with attachments, math, or similar content, the download may be a zip file. To pass a page to another app instead, see [Send a copy of a page](sharing.md#send-a-copy-of-a-page).

## Export a folder

Right-click or long-press the folder, or press its “⋯”, and choose “Export folder…”. Then choose a format and press “Download”:

- “Markdown files (zip)”: the pages with their pictures and attachments, keeping the folders
- “HTML site (zip)”: a small website you can view offline

Pages in subfolders are included.

## Export a space

Open “Space settings” (see [Settings](settings.md) for how), choose “Import & export”, press “Export space”, and choose a format. The formats are the same as for a folder. Attachments that no page uses are not exported.

The copy of your account data in your profile does not include pages, see [Accounts](accounts.md). To take everything with you, export each space.

## Print or save as PDF

Open “Share” and choose “Send a copy”, then “Print or save as PDF”, and press “Open print view”. The print view opens the print dialog, where you choose “Save as PDF”. You can also press “Print / Save as PDF” in the print view. The print view shows what you see when you open the page, which may include your own draft. In the Android app, choose “PDF” and press “Send” to pass the PDF to another app. If an app offers neither choice, open the page in a browser instead.

## Download a large export

A large folder or space, for example with more than 2,000 files or 64 MB, cannot be downloaded directly. Press “Generate in the background”. You are notified when it is ready. If a single page is too large, export its folder, or the whole space if the page is at the top level.

If the server restarts while the file is being made, it starts again by itself. After three tries it fails.

1. Open “Settings” and choose “Import & export”.
2. Under “My exports”, press “Download”.

By default, a file is kept for 7 days and then deleted. Each person can by default have 2 exports in progress and keep 5, up to 2 GB in total. A copy of your account data counts as one of them. When you reach a limit, delete exports you do not need. **After you press “Delete” or “Cancel export”, the file cannot be restored.** Export again if needed.

## Export is unavailable or incomplete

| What you see | What to do |
| --- | --- |
| “Your organization does not allow exporting from this space.” or “Your organization does not allow downloading exports from this space.” | Contact an administrator |
| “Another export is being made. Try again in a moment.” | Wait for the other export to finish |
| “There are no pages to export here.” | The folder holds no pages. Choose another one |
| Attachments could not be included | NOT-INCLUDED.txt in the zip lists them. Export again later |
| A link does not work | Links to pages outside the export do not work in the exported files |

Related pages: [Import Markdown](import.md), [Version history and recovery](history.md), [Sharing and members](sharing.md), [Spaces](spaces.md).
