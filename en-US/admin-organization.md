---
title: Manage an organization
---

[简体中文](../zh-CN/admin-organization.md)

This page explains how organization administrators manage members, groups, roles, spaces, and settings.

Organization administrators can do everything here; site administrators can also do it for any organization. Choose “Administration” in the account menu at the bottom of the sidebar, or under “Me” on a phone. You manage members' memberships only: accounts, and personal spaces, belong to the people themselves.

## Invite and add people

1. Open “Users” > “Invites” and press “Add”.
2. To invite one person, choose “Invite link”, set the “Role” and “Days valid” (1 to 30, 7 by default), and press “Create invite”.
3. To add many people, choose “Import CSV”. The columns are email or username, role, name, and groups (separate several with semicolons). Press “Check”, then “Add N rows” (N is the number of rows).

A link works once and is shown only once. People who already have an account are put into the groups; a new email address is invited. Invitations from a CSV file are sent by email if mail is set up; otherwise, copy each link and send it yourself. You can revoke an open invitation in the list.

## Review requests to join

People can ask to join when “New members wait for an administrator” is on (off by default), or when a [verified email domain](admin-sign-in.md#claim-and-verify-an-email-domain) requires approval.

1. Open “Sign-in & security” > “Single sign-on and domains” and find “Requests to join”.
2. Press “Approve” or “Deny”.

The “Users” page shows how many people are waiting. A denied person is told by email.

## Change roles, suspend, and remove members

On “Users” > “All users”:

- Change the role in the list: administrator, member, or viewer. See [Roles and permissions](permissions.md#organization-roles).
- Choose “Suspend” in the member's menu to stop their access for a time, and “Lift the suspension” to restore it.
- Choose “Remove…” to take them out of the organization. They lose their places in its spaces and groups; their account and personal content stay.

**Note**: before you remove someone, read what the dialog says. Spaces that only they are in go to the recycle bin unless you give them to someone else. The last administrator cannot be removed.

## Give access with groups

A group is added to a shared space with one role, like a person.

1. Open “Groups” and press “New group”.
2. Enter a name and choose the source: “Local group” or “Synced group”. The source cannot be changed later.
3. For a local group, open it and press “Add people”. You can choose “Make administrator” for a member of the group, who can then add and remove its people.

A synced group gets its people from single sign-on. Deleting a group ends at once the access it gave; people, spaces, and drafts are kept.

## Create custom roles

“Roles” appears when custom roles are turned on.

1. Choose “Organization roles” or “Space roles”, and press “New role”.
2. Name the role and select its permissions.
3. Give an organization role through “Holders…”, to members or groups. Choose a space role when you add someone to a space.

Deleting a role takes its permissions from everyone who holds it and cannot be undone.

## Manage, delete, and restore spaces

Open “Spaces” and use the menu of a space:

| Action | What it does |
| --- | --- |
| “Transfer ownership…” | The new owner takes over; the previous owners become editors |
| “Disable…” | Nobody can open or change the space; drafts are kept |
| “Take public pages down…” | The space's public pages stop being served, and links to the space and its pages stop working |
| “View contents…” | See [View a space you are not a member of](admin-approvals-and-audit.md#view-a-space-you-are-not-a-member-of) |
| “Export…” | See [Export spaces and user data](admin-approvals-and-audit.md#export-spaces-and-user-data) |
| “Delete…” | Moves the space to the recycle bin |

A deleted space is kept for 30 days by default. To bring it back, open “Spaces” > “Deleted” and press “Restore”. Only site administrators can purge it earlier. Personal spaces are not listed for organization administrators.

## Limit how spaces and pages are shared

Open “Spaces” > “Settings”. A site administrator sets the values for the whole site; an organization administrator can only make them stricter for the organization.

| Setting | Values, loosest first |
| --- | --- |
| “Who spaces and pages may be opened to” | “Anyone with the link” (default), “Anyone signed in with the link”, “Everyone in the organization”, “Members of the space only” |
| “Who may be allowed to edit” | “Anyone signed in with the link” (default), “Everyone in the organization”, “Members of the space only” |
| “General access of a new space” | “Everyone in the organization can edit”, “Everyone in the organization can read”, “Members of the space only” (default) |

- A space is never open without signing in, so the first two values of the first setting are the same for a [whole space](sharing.md#share-a-whole-space). “Everyone in the organization” stops space links for people outside it. “Members of the space only” closes all spaces and pages to everyone else.
- Where editing is no longer allowed, those people can still read.
- A tighter limit acts at once. What was chosen is kept and counts again when the limit is lifted.
- “General access of a new space” only sets how new spaces start. If it is locked, every space of the organization has that access. If it is locked or restricted in any way, whole spaces cannot be shared by link.
- An administrator who is not a member of a space can only narrow its access. To widen it, take the space over first.

## Limit and disconnect third-party apps and tokens

Open “Sign-in & security”. These settings count only for app connections and API tokens bound to this organization.

“Allowed apps” is on the “Third-party apps and tokens” tab, where each change is saved at once. The others are on the “Settings” tab under “Third-party apps and tokens”; press “Save N” after you change them.

| Setting | Choices | Default |
| --- | --- | --- |
| “What third-party apps may do” | “Off”, “Read only”, “Read and write” | “Read and write” |
| “Allowed apps” | “All” or “Only listed”; there is also a “Not allowed” list | “All” |
| “Disconnect third-party apps after” (from the authorization) | “No limit”, 30, 90, 180, or 365 days | “No limit” |
| “What API tokens may do” | “Off”, “Read only”, “Read and write” | “Read and write” |
| “API tokens expire after” (from the day a token is made) | “No limit”, 30, 90, 180, or 365 days | “No limit” |

- The “Allowed” list appears once you choose “Only listed”. In the “Allowed” or “Not allowed” list, press “Add” and enter the site address of the app, or tick “Apps on people’s own devices”. With “Only listed”, an API token can no longer connect an MCP client either; direct use of the API is not affected.
- By default, these can only be the same as the site's or stricter. A setting that the site's limit leaves no choice in is not shown; with both apps and tokens turned off by the site, there is no “Third-party apps and tokens” tab. To undo a value of your own, turn on “Use the site's setting” for it on the “Settings” tab; for “Allowed apps”, press “Use the site’s value” below it.
- A limit does not delete existing connections or tokens: what goes beyond it is refused at once, and works again when the limit is loosened. A token past its time also works again once the limit is loosened. An app connection is removed 90 days after it was last renewed, and does not come back after that. To end access for good, disconnect the app or revoke the token.
- [Those who manage a space](api-and-mcp.md#limit-and-remove-apps-in-a-space) can tighten what apps may do in that space.

The following cannot be undone: an app then has to be authorized again, and a token has to be created again. The people concerned are notified. When an organization administrator does this, the connections and tokens of site administrators, and of people with more rights than the one acting, are kept.

- **“Connected apps”**: one row for each app. In its menu, choose “See people” (to disconnect one person from it, or all of that person's apps), “Disconnect everybody”, or “Do not allow this app” (which disconnects it and adds it to the “Not allowed” list). The menu beside the title of the list has “Find a person” and “Disconnect everything”.
- **“API tokens”**: in the “Tokens” list, choose “Revoke” for one token, “Revoke all of this person’s tokens”, or “Revoke all”.

## Require repositories in your organization

Open “Storage & sync” > “Settings” and, in “Own repositories”, open the line “Must spaces use their own repository”, turn off “Use the site's setting”, and press “Save N”. The organization has one choice, “Own repository required”:

- New spaces need a repository from the start. Where the organization has a [storage target](admin-storage.md#store-new-spaces-in-your-github-organization), that meets it.
- Spaces that have a repository of their own do not go back to the server.
- Existing spaces without one get no last day. Only the [site's rule](admin-own-repositories.md) sets last days and exemptions.

## Set up welcome pages and daily text

At their first sign-in, new people can get a copy of a space in a “Getting started” folder of their personal space.

1. Open “Users” > “Welcome pages”.
2. Choose a “Template space”. You can pick only a shared space that you can read. A template holds at most 200 pages and 50 MB of attachments. If it has a folder for each language, the limits apply to each of these folders.
3. Press “Save N” (N is the number of changes).

A site administrator can lock one template for every organization. Under “Settings” > “Daily text”, the organization can set up interfaces of its own, or use the site's, if the site allows it.

## View public traffic

Open “Statistics” to see how much was sent for each public site of the organization, and how often its pages were opened. See [View statistics](admin-site.md#view-statistics) for what the figures mean.

## Respond to feedback

1. Open “Feedback” and choose an entry under “Open”.
2. Press “Close”, and optionally write a reply. The sender sees the reply in Activity.

Feedback is kept for 365 days.

## Change the organization's settings

1. Open the page for what you want to change, such as “Users”, “Spaces”, “Storage & sync”, or “Sign-in & security”, and choose its “Settings” tab. The terms of service, privacy policy, and contact address are under “Settings” > “General” in the sidebar.
2. Each setting is one line. Use a switch on the line itself; for other values, open the line. Some settings are in groups; open the group first.
3. Press “Save N” (N is the number of changes).

A setting with “Use the site's setting” turned on follows the site. An organization's administrator sees only what can be changed: settings that the site has locked, or that leave one choice, are not shown, and some can only be made stricter. A page with nothing to change has no “Settings” tab.

Under “Storage & sync” > “Settings”, “Allowed attachment types” decides which files people can add to the organization's spaces. By default these are the types a page can show. See [Choose which files can be attached](admin-storage.md#choose-which-files-can-be-attached).

The organization's logo is under “Settings” > “General” in the sidebar (PNG, JPEG, WebP, or GIF, at most 1 MB). Only a site administrator can rename, disable, or delete an organization.

Related pages: [Sign-in, addresses, and mail for an organization](admin-sign-in.md), [Roles and permissions](permissions.md), [Organizations](organizations.md).
