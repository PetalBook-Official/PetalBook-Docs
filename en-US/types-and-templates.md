---
title: Page types and templates
---

[简体中文](../zh-CN/types-and-templates.md)

A template gives new pages a fixed starting point.

A page type gives pages of one kind the same properties, such as author and rating for reading notes. Everyone who can read a space can see them. Creating, changing, deleting, and assigning them to folders is for [owners](spaces.md) and others with the manage permission. Other people do not see those buttons and menu items.

Both are in the settings of the current space, under “Templates” and “Types”. See [Settings](settings.md).

## Create a page from a template

1. In a folder, press “New”. On a phone, press “New” in the bottom bar, then “Page”.
2. If the space has templates, the “New page” dialog appears. Under “Template”, choose a template or “Blank page”.
3. Press “Create”.

If the folder has a default template, it is already selected. A new page in the inbox and a quick note do not ask: they use the default template for quick notes.

## Fill in page properties

A page with a type shows “Properties · type name” below the title and tags. People who can edit the page can fill in the fields there. A value that does not fit its field is kept and marked. Properties that the page has but the type does not list are under “Not in this type”, where you can clear them one by one.

## Create and edit templates

1. Open “Templates” in the settings, and press “New template”, or press an existing template.
2. Enter the “Template name” (it cannot be changed later). Fill in “Title”, “Subtitle”, “Type”, “Tags”, and “Body (Markdown)” as needed.
3. Press “Create” or “Save”.

In the title, the properties, and the body, `{{date}}`, `{{time}}`, and `{{datetime}}` are replaced with the date and time when a page is created. Changing a template does not change pages already made.

**A deleted template cannot be recovered.** Default settings that use it are removed with it. To delete one, open it, press “Delete”, and confirm.

## Set default templates

- **Folder**: choose “Set default template…” in the menu of the folder, choose a template, and press “OK”. Or, under “Default templates” in “Templates”, press “Set a default for a folder”, choose a folder and a template, and press “Set as default”; “Remove” takes it off.
- **Quick notes**: under “Default templates”, choose a template for “Quick notes”.

A folder default applies to that folder only, not to its subfolders. The top level cannot have a default template.

To open the menu of a folder: on a computer, right-click the folder in the sidebar or a list, or press its “More actions” (⋯). On a phone, open “Folders” from “Home” and press ⋯ on the folder.

## Create a page type

1. Open “Types” in the settings and press “New type”.
2. Enter the “Name” (it cannot be changed later) and the “Title” that people see (you can change it at any time).
3. Press “Add a field” and enter its key, title (optional), and kind. The key is the name under which the property is stored in pages. The kinds are Text, Long text, Select, Multi-select, Date, Number, Checkbox, and URL. For Select and Multi-select, write one option per line.
4. Press “Create”.

## Set a folder's type

1. Choose “Set type…” in the menu of the folder.
2. Choose under “Type” and press “OK”.

The pages in the folder get the fields of the type, and the folder can be [viewed as a table](views.md#view-and-edit-in-a-table). Subfolders without a type of their own use it too. A page that already has a type of its own keeps it, for example a page made from a template with a “Type”. To remove the type, choose “No type”, or press “Remove” in “Types”. Values already in pages are not deleted. The top level cannot be given a type this way.

## Change or delete a type

Open “Types” in the settings, press a type, make your changes, and press “Save”. The changes apply for everyone. The key of an existing field cannot be changed here. Removing a field does not clear the values in pages.

To rename a key, you need the manage permission. Open a page of the type and press the pencil beside the field name in its properties (on a computer it appears when the pointer is on the name). Enter the “New key” and press “Rename”. **This rewrites every page of the type that has the property, and other members see the change.**

To delete a type, press “Delete type” and confirm. Values in pages are kept, and folders that use the type lose it.

Related pages: [Views](views.md), [Organize pages](organize.md), [Edit a page](editor.md).
