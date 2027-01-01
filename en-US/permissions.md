---
title: Roles and permissions
---

[简体中文](../zh-CN/permissions.md)

This page lists what each role can do, to find out why a button is missing or to decide which role to give.

A space role applies to one space; an organization role applies to the whole organization.

## Space roles

See and change them under “Space settings” > “Members”; the steps are in [Sharing and members](sharing.md#change-a-role).

| Action | Owner | Editor | Viewer |
| --- | --- | --- | --- |
| Read, search, see history, download attachments | ✓ | ✓ | ✓ |
| Add favorites | ✓ | ✓ | ✓ |
| Export the space (default setting) | ✓ | ✓ | ✓ |
| Create, edit, move, and delete pages and folders | ✓ | ✓ | — |
| Manage tags and views, upload attachments, import | ✓ | ✓ | — |
| Add and remove members and groups, change roles | ✓ | — | — |
| Share a single page with chosen people | ✓ | — | — |
| Open the whole space to others ([general access](sharing.md#share-a-whole-space)) | ✓ | — | — |
| Change the space name and icon, page types, and templates | ✓ | — | — |
| Set up sync and publishing, make pages public | ✓ | — | — |
| [Limit and remove third-party apps in the space](api-and-mcp.md#limit-and-remove-apps-in-a-space) | ✓ | — | — |

You are the only person in your personal space: you own it, and it cannot have members. While a space is read only (for example over a usage limit), actions that write are not available; see [Spaces](spaces.md). Administrators can limit exporting to those who manage a space, or turn it off.

## Organization roles

“Settings” > “Organizations” shows your role in each organization.

| Action | Admini&shy;strator | Member | Viewer |
| --- | --- | --- | --- |
| Read the spaces you belong to | ✓ | ✓ | ✓ |
| Edit and manage those spaces as your space role allows | ✓ | ✓ | — |
| Create spaces | ✓ | ✓ | — |
| Manage members, invitations, groups, settings, and roles of the organization | ✓ | — | — |
| Manage the settings and members of a space without joining it (not its owners or remote repository) | ✓ | — | — |
| Take over, transfer, and delete spaces, see and restore spaces in the recycle bin | ✓ | — | — |
| View space content read only, view as a member, export | ✓ | — | — |
| See usage and the audit log | ✓ | — | — |
| [Limit and disconnect third-party apps, and revoke tokens](admin-organization.md#limit-and-disconnect-third-party-apps-and-tokens) | ✓ | — | — |

**With the organization role “Viewer”, you can at most read in every space of that organization**, even where a space makes you “Editor” or “Owner”.

Taking over a space requires a reason and notifies the previous owners. After a takeover or transfer, the previous owners become “Editor”. Some administrative functions may not be turned on for an organization. For what administrators can see, see [Organizations](organizations.md#what-organization-administrators-can-see).

A group administrator is not a separate organization role, and can only add and remove the people of the groups they administer, under “Groups you administer” in “Settings” > “Organizations”. If the site or the organization allows it, they can also appoint and remove its other administrators.

## Custom roles

An “Administrator” of an organization can create two kinds of roles in the administration. This is unavailable if the organization does not have custom roles turned on.

- **Space roles**: chosen when adding a member, alongside “Owner”, “Editor”, and “Viewer”. They always include “Read”, and can add “Edit”, “Manage members”, and “Manage the space”.
- **Organization roles**: granted to members or groups. They only add administrative permissions (for example, managing invitations only) and never remove any. They do not give access to the content of spaces.

Nobody can grant permissions that they do not hold.

## Site administrators

Site administrators run the whole server. They hold the administrative permissions of every organization and manage the site settings. After giving a reason, they can view any space, including personal spaces; they can also export these spaces. See [Spaces](spaces.md#personal-and-shared-spaces).

## How multiple roles combine

If you are in a space both as a member and through one or more groups, you have the permissions of all those roles together. For example, if your own role is “Viewer” and your group’s role is “Editor”, you can edit. The limit of the organization role “Viewer” applies on top of the combined result.

Related pages: [Sharing and members](sharing.md), [Organizations](organizations.md), [Spaces](spaces.md).
