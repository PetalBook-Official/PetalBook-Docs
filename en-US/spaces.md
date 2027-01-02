---
title: Spaces
---

[简体中文](../zh-CN/spaces.md)

A space is a separate collection of notes with its own pages, folders, tags, members, and settings.

Use different spaces for different things, such as your own notes and your team’s material.

## Personal and shared spaces

| | Personal space | Shared space |
| --- | --- | --- |
| How many | One per account, created automatically | You can create them, up to a limit; see [Create a shared space](#create-a-shared-space) |
| Who sees it | Only you; if you [share a single page](sharing.md#share-a-single-page), those people see only that page (for administrators, see below) | The members of the space, and those it is [opened to](sharing.md#share-a-whole-space) (for administrators, see below) |
| Can have members | No | Yes |
| Can be left | No | Yes |
| When it is deleted | Together with your account | When an administrator deletes it; a space that only you are in is also deleted when you delete your account or leave its organization |

A personal space is first named “My notes”, and you can rename it.

Site administrators, who run the server, can view any space, including personal spaces. Organization administrators can view the shared spaces of their organization, but not personal spaces. They must give a reason before viewing. They can also export these spaces without giving a reason. An export leaves out the text of other people’s drafts that are not saved as a version, but it can include attachments used in those drafts. Viewing and exporting are recorded, but you are not notified by default. See the [Privacy policy](privacy.md) for details.

## Switch spaces

- **On a computer**: press the name of the space at the top of the sidebar, then choose a space. With more than 10 spaces, the list has a search box and shows only the spaces you pinned or opened recently; press “All spaces” to see them all.
- **On a phone**: press “Me” in the bottom bar and choose a space under “Spaces”. Only the current space and a few others are listed; press “All spaces” to see them all. You can also press the name of the space at the top of “Home”.

In the list on a computer, or in “All spaces”, press the pin beside a space to pin it. You can pin up to 20. With more than 10 spaces, pinned spaces come first in the list; under “Me” on a phone, they are also listed ahead of others. Pins change only the lists that you see.

The buttons for the space settings and for inviting people are under the name of the current space in the space menu: see [Open settings](settings.md#open-settings).

## Create a shared space

1. Open the list of spaces and choose “New space…”. On a phone, you can also press “New space” under “Me”.
2. Enter a name.
3. If “Where it is stored” appears, choose where the space is kept. If you are not sure, keep the default.
4. Press “Create”.

You become the owner of the space. To add people, open “Space settings” > “Members”:

- A space of an organization: press “Add”. The person becomes a member at once.
- A space of your own (not in an organization): press “Invite”. **The person becomes a member only after accepting the invitation.**

For the steps, see [Sharing and members](sharing.md#add-members).

**If you belong to an organization**, switch to it before you create the space. A space belongs to the organization you create it in, and only administrators can move it later.

If you cannot create a space, the reason may be that:

- your role may not create spaces; “New space…” is then not shown.
- you have reached the limit on spaces, by default 3 in each organization. If you are in no organization, your personal space counts too, so you can create 2 more.
- you or the organization are over a usage limit.
- you belong to an organization but are not in it at the moment.

## Roles of members

- **Owner**: manages members, changes settings, and reads and edits pages
- **Editor**: reads and edits pages
- **Viewer**: only reads pages

A space always has at least one owner. An organization can add roles of its own.

## Change the name and icon

Owners of the space can do this, except while the space is read only:

- **Name**: open “Space settings” > “General”, press the “Space name” row, change the name, and press “Save”.
- **Icon**: open “Space settings” > “General”, press the “Icon” row, and choose an emoji or a built-in icon, or upload an image.

“Space settings” also covers sync, publishing, import and export, and more. Members who do not manage the space can only view some of it. Under “General”, owners can also limit what third-party apps may do in the space, or remove them from it; see [Third-party apps and tokens](api-and-mcp.md#limit-and-remove-apps-in-a-space).

## Leave a space

1. Open “Space settings” > “Members”.
2. Open “More actions” in your own row and choose “Leave space…”.
3. Press “Leave”.

You can no longer open the space, unless a group you are in still has access, or the space is [open to you in another way](sharing.md#share-a-whole-space). The pages you wrote stay. To come back, an owner of the space has to add or invite you again.

You cannot leave directly if:

- you are the only owner. Make someone else an owner first.
- you are the only person in the space. When you no longer need it, ask an administrator to delete it.
- you are in the space only through a group. Contact an owner of the space or an administrator of the group.

## Delete a space

You cannot delete a single space yourself; an administrator has to do it: an organization or site administrator for the spaces of an organization, and a site administrator for all others. If you want a space of yours deleted, contact them.

A deleted space goes to the recycle bin and is kept for 30 days by default. Administrators can restore it during that time. After that it is permanently deleted and cannot be restored.

**Note**: when you delete your account, the spaces only you are in are permanently deleted with it and do not go to the recycle bin. When you leave an organization, its spaces that only you are in go to the organization’s recycle bin. Export what you want to keep first, or add another owner.

## Spaces and organizations

An organization is the shared area of a company, school, or team in PetalBook, with its own members, spaces, and administrators. You can belong to none, one, or several.

Once you belong to an organization, “Organizations” appears above the list of spaces. Choose an organization to see your spaces in it, or “Personal” to see your own.

Your account and your personal space always belong to you. After you leave an organization you can no longer open its spaces, but your account and personal space are not affected.

To leave an organization, open “Settings” > “Organizations” and choose “Leave”. Before you do:

- Spaces of the organization that only you are in go to the organization’s recycle bin.
- For a space that only you own but that has other members, you have to choose who takes it over.
- If the organization’s single sign-on is your only way to sign in, add another one under “Settings” > “Security” first.
- The last administrator of an organization cannot leave it.

## A space cannot be edited

| What you see | Reason | What you can do |
| --- | --- | --- |
| You can read, but there is no “New” and no other message | Your role in the space or in the organization is viewer | Ask an owner of the space to change your role. If you still cannot edit, ask an organization administrator to change your role in the organization |
| “Read-only: … over disk limit.” or “Read-only: … over page limit.” | A usage limit is exceeded | See below |
| “Read-only until a repository is connected.” or “Read-only until the owner connects a repository.” | The server requires the space to be connected to an external Git repository (a place that keeps files and their history), and its last day has passed | An owner [connects one](git-sync.md#when-a-repository-of-your-own-is-required). Nothing is deleted |
| “Disabled” | An administrator disabled the space, and nobody can open it | Contact the administrator |
| “Archived” | The space has not been used for a long time | Open it and wait until its content is restored |

**When a usage limit is exceeded**, you can still read, search, export, and delete pages. Text you are editing is kept as a draft. What you can do:

- **Page limit exceeded**: delete pages that are not needed.
- **Disk limit exceeded**: ask an administrator to delete a space that is no longer needed, or have an owner of the space press “Options” in the notice, press “Sync settings”, and move the space to storage of their own. Deleting only pages does not reduce disk use, because history is kept.
- **Either limit**: ask an administrator to raise it.

The space can be edited again once usage is back within the limit. The server measures usage from time to time, so after you delete pages this can take a few hours.

The usage of a space counts for its first owner; a space of an organization also counts toward the total of the organization. “Settings” > “Storage” shows only what counts for you (in the apps, choose “Cloud”); if the first owner is someone else, ask them.

Related pages: [Sharing and members](sharing.md), [Your account](accounts.md), [Write your first page](getting-started.md).
