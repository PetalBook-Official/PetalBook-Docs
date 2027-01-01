---
title: Edit a page
---

[简体中文](../zh-CN/editor.md)

This page explains how to insert content, format it, and arrange a page.

To edit a page, you need permission to edit in the space. If the top of the page shows “Read only” (only a lock icon in a narrow window), you can only view it. Your work is saved automatically; see [Write your first page](getting-started.md#saving).

On a computer and other wide screens, a toolbar sits above the body; tools that do not fit are under “More” (⋯) at its end. On a phone, tap the body and the toolbar appears above the keyboard; swipe it sideways to see more buttons. If there is no toolbar, check that the [editing mode](#switch-editing-modes) is not “Markdown source”.

## Insert content

1. Type `/` at the start of a paragraph or after a space. You can also press “Insert” in the toolbar (on a phone, “+” above the keyboard).
2. Keep typing to filter the list, for example `table`.
3. Choose what to insert.

You can insert a table, a divider, an image (uploaded, or by its address with “Image from link…”), a file, a link to a page, a footnote, an inline formula, a formula block, and today’s date. The list also has headings, lists, a quote, a [callout](#use-callouts), and a code block, which change the paragraph that has the cursor. For images and files, see [Images and attachments](attachments.md). To link to another page, you can also type `[[`.

## Format text and paragraphs

- **Text**: bold, italic, strikethrough, inline code, and links. On a computer, these buttons appear next to the text you select.
- **Paragraphs**: on a computer, choose “Text” or “Heading 1” to “Heading 4” under “Text style”. The toolbar also has a bulleted list, a numbered list, a task list, “Quote”, and “Code block”. On a phone, press “Actions for this block” (⋯) above the keyboard and choose under “Turn into”.
- **Indentation**: use “Indent” and “Outdent” to change the level of a list item. You can also press Tab and Shift+Tab.
- **Links**: select text, press “Link”, enter the address, and press “OK”. You can also press Ctrl+K (⌘K on a Mac). Put the cursor in a link to change its address, open it, or remove the link.
- “Clear formatting” removes bold, italic, strikethrough, and inline code. Links stay.

You can also type [Markdown](markdown.md#where-you-can-use-markdown), for example `#` and a space at the start of a line. To reverse a change, press “Undo”.

## Use callouts

A callout is a quote with a name and a color, used to draw the reader’s attention to a passage. There are five kinds: “Note”, “Tip”, “Important”, “Warning”, and “Caution”.

- **Insert**: type `/` and choose “Callout”; you get a “Note”. Type the name of a kind, for example `/warning`, to insert that kind directly. “Turn into” for a paragraph also offers “Callout”.
- **Change the kind**: in the callout, type `/` and choose another kind, or choose it under its “Turn into”.
- **Back to a quote**: choose “Quote” in the same places.

On a computer, “Turn into” is in the [menu of the block handle](#move-blocks-or-turn-them-into-another-type); on a phone, it is under “Actions for this block”.

## Move blocks or turn them into another type

A paragraph, a heading, a list item, a table, or a quote is each one block.

On a computer, move the pointer over a block. Two buttons appear to its left:

- “+”: add a block below and open the list of what to insert.
- The handle: drag it to move the block, or click it to open a menu with “Turn into”, “Duplicate”, “Move up”, “Move down”, and “Delete”. “Turn into” applies to paragraphs, headings, list items, and quotes.

You can also press Ctrl+Shift+↑ or ↓ (⌘⇧↑ or ↓ on a Mac) to move the block that has the cursor. “More” at the end of the toolbar also has “Move up”, “Move down”, “Duplicate”, and “Delete”; use these on a tablet without a mouse.

On a phone, put the cursor in the block and use the move up and move down buttons in the toolbar. “Duplicate”, “Delete”, and “Turn into” are under “Actions for this block”. Deleting does not ask for confirmation; press “Undo” if you delete the wrong block.

“Move up” and “Move down” keep a list item within its list. By dragging, you can put it into another list, but not outside a list.

## Edit a table

Insert a “Table” as described under “Insert content”. Then:

- **Computer**: move the pointer over the table and press the handle of a row, a column, or the whole table to open its menu. The “+” below the table and the one to its right add a row or a column at the end. While the cursor is in the table, the “Table” button in the toolbar offers the same actions.
- **Phone**: put the cursor in a cell, press “Actions for this block”, and choose under “Table”.

You can insert and delete rows and columns, set the alignment of a column, or delete the whole table. To reverse a deletion, press “Undo”.

The first row is the header row. If you delete it, the next row becomes the header. A cell holds only inline content, such as text, links, and images. It cannot hold lists or headings, and cells cannot be merged.

## Switch editing modes

Press the “Edit mode” button at the top right of the page. In a wide window, each mode has its own button.

| Mode | Use |
| --- | --- |
| “Visual” | The default. No knowledge of Markdown is needed |
| “Markdown source” | Edit the source of the page directly |
| “Side by side” | The source and the formatted page next to each other, both editable. Not available on narrow screens, including phones |

The app remembers the mode you used last on this device. You can also change “Default edit mode” under “Settings” > “Preferences”. When you make a change in “Visual”, the Markdown of the body is rewritten in one consistent style. For example, a list that uses `*` changes to `-`. The content stays the same.

In the two modes that show the source, a space owner can also select “Edit the header as YAML too (advanced)”. The header holds the title, tags, and other details of the page. If it has an error, fix it or press “Discard changes” before switching back to “Visual”.

## Open a page beside a list

On a computer and other wide screens, you can open a page beside a list of pages, such as “Recent” or a folder, without leaving the list:

- Move the pointer over the row of the page and press the “Open beside” button that appears at its end. You can also right-click the page and choose “Open beside”.
- You can edit the page there, in “Visual” mode only. “Previous page” and “Next page” open the pages next to it in the list.
- Press “Open full page” to go to the whole page, or “Close side peek” to close it.

To open pages beside the list with a single click, go to “Settings” > “Preferences” and set “A click on a page in a list opens” to “A side peek”. On a phone, the full page always opens.

## Change the page width

1. Press “More actions” (⋯) at the top right of the page and choose “Page width…”.
2. Choose “Standard”, “Wide”, “Full”, or “My default”.

**A width you choose for a page is saved in the page, and everyone who opens it sees it.** To change your own default, use “Default page width” under “Settings” > “Preferences”. On a phone, all widths look the same.

## Resolve an editing conflict

When you and someone else change the same page at the same time, changes in different places are usually merged automatically. The save status icon at the top of the page then changes. Press it to see whose changes were merged, for example “Merged with changes by …” with a name, or “Merged with your own changes made elsewhere.” If the app cannot tell whose they were, or you have the page only through a link or because it was shared with you by name, it reads “This page was also changed while you were editing. Those changes are merged in here.”

When the changes cannot be merged, or you wrote different drafts on two devices, a dialog shows the two copies. You can close it for now. To open it again, press the save status icon, and then “Resolve”.

**A draft that you do not choose is deleted and cannot be recovered.**

1. Compare the two copies. If needed, press “Show full text”.
2. If both contain text that you want, first close the dialog by pressing outside it. Text in the dialog cannot be copied, but the page still shows what you wrote on this device, and you can copy it from there. Then open the dialog again, choose the other copy, and paste your text into it.
3. If you need only one of them, press its button, for example “Keep mine” or “Use the file’s version”.

Related pages: [Write your first page](getting-started.md), [Images and attachments](attachments.md), [Settings](settings.md).
