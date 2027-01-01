---
title: Images and attachments
---

[简体中文](../zh-CN/attachments.md)

You can put pictures and other files in a page.

Adding, changing, and removing them requires permission to edit the page. Setting a cover requires permission to edit the space. If you can only read, you can still open and download them. For use without a connection, see [Use PetalBook without a connection](devices.md).

## Add images and attachments

Place the cursor where the file belongs, then use one of these ways:

- **Computer**: drag files into the text, or paste a screenshot. You can also press “Image” in the toolbar and choose “Upload…”, or press “File”. If a narrow window does not show them, press “Insert” (+).
- **Phone**: tap the text, and in the bar above the keyboard press “Insert” (+), then choose “Image…” or “File…”.

On any device, you can also type / on an empty line and choose “Image…” or “File…”. You can select several files at once.

A picture that browsers can show (such as PNG, JPEG, GIF, WebP, or SVG) appears in the page, whichever way you add it. Any other file appears as a link named after the file. A HEIC photo is converted to JPEG. If your browser cannot read it, a message asks you to save it as JPEG and add it again.

During an upload, “Uploading …” is shown where the file will go. **Do not leave the page before the upload is done**, or files that are not finished will not appear in it.

In “Quick note”, press “Add files”, paste, or drop them. They are uploaded after you press “Save to inbox”. If a file cannot be uploaded, the text and the other files are still saved.

## Add a picture by its link

If a picture is already on the web, you can enter its address instead of uploading a file.

1. Press “Image” in the toolbar and choose “Link…”, or type / on an empty line and choose “Image from link…”. On a phone, press “Insert” (+) in the bar above the keyboard, then choose “Image from link…”.
2. In “Image from link”, enter the address. The description is optional.
3. Press “Insert”.

You can also paste `![description](https://example.com/picture.png)`: see [Markdown syntax](markdown.md#links-and-images).

Use an address that starts with `https://`. A picture at an `http://` address may not appear.

**Before you add one**:

- The picture stays on the other website. The space holds only its address. If the picture is removed or moved there, it no longer appears in your page.
- Each time the page is opened, the reader's browser asks that website for the picture, so the website can see the reader's IP address.

To keep a picture, or to avoid this, download it and upload it instead.

## Which files you can add

Administrators decide which types of files a space takes. By default these are the types a page can show:

- **Pictures**: PNG, JPEG, GIF, WebP, AVIF, SVG, BMP, and ICO
- **Audio**: MP3, M4A, OGG, and WAV
- **Video**: MP4, WebM, and MOV
- **Documents**: PDF and plain text (.txt)

Other files, such as Word documents and .zip files, can be added only if an administrator allows them. In a space of an organization, the setting of the organization applies. In your personal space, and in other spaces that belong to no organization, the setting of the site applies.

A file of another type is not added, and a message names the file and the types that are allowed. If you add several files at once, those that are allowed are still added. The same rule applies to covers, “Quick note”, imports, and files moved from the drop area to the inbox. It does not apply to the drop area itself.

The type is judged by the extension of the file name. Unless the space takes all types, the server also refuses some files whose content clearly does not match the extension, for example a .zip file renamed to .png.

Files that are already in a space stay usable when the setting changes. Files that arrive through a [connected Git repository](git-sync.md) are not checked.

## Download an attachment

- **When you can edit the page**: press the link, then press “Open link” in the small box that appears. On a computer, you can also hold Ctrl (⌘ on a Mac) and click the link.
- **When you can only read**: press the link.

In a browser, pictures, PDF files, plain text, and common audio and video files open in a new tab. Other files are downloaded under the name they had when uploaded. In the computer and phone apps, a file may be saved to your device directly.

Without a connection, the app can still open attachments that are already on this device. For any other you see “This file is not on this device. A connection is required to open it.” For what is kept, see [What is kept on your device](devices.md#what-is-kept-on-your-device).

A picture shown in the page has no download button. In a browser on a computer, you can right-click the picture and save it.

## Describe or remove an image

Select a picture to show a small box:

- **“Description”**: the file name without its extension by default. Screen readers read it. It is not shown as a caption under the picture.
- **Remove**: press “Remove image” (the trash can) in the box.

To remove the link to an attachment, delete it like any text. Removing a picture or a link from a page does not delete the file: see [Clean up unused attachments](#clean-up-unused-attachments).

## Set a cover

A cover appears across the top of the page and on its card.

1. Press “Add cover” above the title (on a computer, it appears when the pointer is near the title), or choose “Add cover…” in the “⋯” menu of the page.
2. Press “Upload an image”, or pick one under “Images in this page”. The cover is saved at once, and everyone who can read the page sees it.

To change or remove it, use “Change cover” and “Remove” on the cover, or “Change cover…” and “Remove cover” in the page menu.

## Upload original images

When you add a picture or a cover, a large PNG or JPEG (over 300 KB, or with a side over 2560 pixels) is by default compressed to the WebP format, with no side over 2560 pixels. If this does not make it clearly smaller, your original file is uploaded. GIF (and animated PNG), SVG, WebP, and other files stay as they are.

To always keep the original: open “Settings” > “Preferences” and, under “Editor”, turn on “Upload original pictures”. Open “Settings” from the account menu at the bottom of the sidebar, or on a phone from “Me” in the bottom bar. The choice applies to this device only. If the space takes HEIC files, a HEIC photo is then not converted and appears as a link.

**Note**: a photo uploaded as it is can carry information such as where and when it was taken, and anyone who can open it can read that. This includes pictures that were not compressed.

## A file cannot be uploaded

| Reason | What you can do |
| --- | --- |
| The file is over the limit for one file, 10 MB by default. Administrators can set another value for the site, an organization, or a person | Make the file smaller or split it, or ask an administrator. The limit is checked against your original file, even for a picture that would be compressed |
| The space does not take files of this type | Save the file as a type the message names, or ask an administrator. See [Which files you can add](#which-files-you-can-add) |
| The content of the file does not match its extension | Give the file the extension that matches its content, or save it again in the right format |
| The space is read-only because it is over a usage limit | See [A space cannot be edited](spaces.md#a-space-cannot-be-edited) |
| The space has reached its storage limit on the server | Contact an administrator |
| You can only read the space | Ask an owner of the space to change your role |
| Attachments need a repository of their own, and the space has none yet or the last day has passed | Ask an owner of the space to [connect an attachment repository](git-sync.md#when-attachments-are-past-the-last-day) |

When an upload fails, a message names the file and the reason, and nothing is inserted in the page.

If you added a file in the app without a connection and the space does not take it, the file stays on your device and the app gives the reason. You can save it elsewhere, put it in the drop area, or remove it from the page. If an administrator allows the type later, the file is sent by itself.

## Where attachments are kept

This depends on the space. Its owners see the place under “Space settings” > “Sync”, in the “Attachments” row.

| Shown as | Where the files are | A removed file |
| --- | --- | --- |
| “PetalBook server” | On the server, outside the version history. This is the case for a space made on the server without a Git repository of its own | Is deleted after 30 days |
| “Stored with the notes” | In the Git repository of the space | Stays in the history |
| “Separate repository” | In a [second Git repository](git-sync.md#store-attachments-separately) | Stays in the history of that repository |
| “Site's bucket” | In a storage bucket of the site | Is deleted after 30 days |

For files kept on the PetalBook server:

- The same file added more than once in a space takes room only once.
- They count toward the [disk limit](usage.md), also when the pages of the space are in a repository of your own.
- A file removed by a cleanup can be restored for 30 days and does not count during that time. “Restorable attachments” in the same place shows how much such files take. Restoring one needs free room again.
- After the 30 days the file is deleted permanently. Earlier versions of pages that used it can no longer show it.
- When a space is deleted, its files are kept as long as the space is in the recycle bin.

## Clean up unused attachments

A file that no page or draft refers to stays in the space until it is cleaned up. This includes the attachments of deleted pages. Only those who manage the space, usually its owners, can clean up. A file is listed once it has been in the space for 7 days.

**Note**: the cleanup looks only at the current pages and drafts, not at earlier versions. After it, earlier versions that used these files can no longer show them. A removal can be undone for 30 days. After that, the app cannot restore the files.

1. Open “Space settings” (“Space settings…” on a Mac). To find it on a computer, press the name of the space at the top of the sidebar. On a phone, press “Me” in the bottom bar, then “⋯” beside the current space.
2. Under “General” > “Problems”, press “See the problems”.
3. In the group “Attachments no page refers to”, press “Review and remove”. If the group is not there, there is nothing to clean up.
4. Select the files, press “Preview”, check the list, press “Remove … files”, then confirm with “Remove”.

To restore files, press “Recently removed” on the “Problems” page, select them, and press “Restore … files”.

Whether a cleanup frees room depends on [where the attachments are kept](#where-attachments-are-kept). Files on the PetalBook server stop counting toward the disk limit when they are removed. Files in a Git repository usually stay in its history, so the usage does not go down. You can also clean up while a space is read-only because it is over a limit.

To clean up automatically, those who manage the space can turn on “Clean up every day” under “Clean up attachments automatically” in “Space settings” > “General”. It is off by default. When it is on, unused attachments that have been in the space long enough (30 days by default) are removed, and the owners of the space are notified. These removals can also be undone for 30 days. If organization or site administrators have set this for everyone, you cannot change it here.

Related pages: [Spaces](spaces.md), [Edit a page](editor.md), [Use PetalBook without a connection](devices.md).
