---
title: View others' content, approvals, and the audit log
---

[简体中文](../zh-CN/admin-approvals-and-audit.md)

This page explains how administrators read the audit log, view or export content that is not theirs, and approve such requests.

Site administrators can do all of it. Organization administrators can do it for their organization, within what the site allows. Everything on this page is recorded.

## Read the audit log

1. Open “Administration” > “Audit log”. The newest entries are first.
2. Filter by category, kind, user, actor, or date. Dates are in UTC.
3. To save the result, press “Download CSV” (at most 100,000 rows).

An organization's administrators can read its log only if the site allows it; by default, it is off for new organizations. “Sign-ins” are recorded by default. “Reads”, “Downloads”, and “API calls” are off until turned on under “Audit log” > “Settings”. Other categories are always recorded. Site administrators choose the source of “IP locations” on the tab of that name.

## View a space you are not a member of

1. Open “Spaces” and choose “View contents…” in the menu of the space.
2. Enter the reason (required, up to 500 characters).

The view is read only and lasts one hour. It is recorded, and the members are not told. Organization administrators cannot view personal spaces.

## View as a user

1. Open “Users” and open the person.
2. Press “View as this user” and enter the reason.
3. Open the view.

You see the organization's spaces as that person does, read only, for at most one hour. Their personal space, drafts, and account are never shown. The setting “Tell people when an administrator views the app as them”, in “Privacy and administrator access” under “Users” > “Settings”, can be: do not tell (the default), tell afterward, or ask first. When asked first, the view starts when the person agrees, or after 24 hours without an answer.

## Approve another administrator's request

When “Viewing or exporting as someone needs a second administrator”, in “Privacy and administrator access” under “Users” > “Settings”, is on (off by default):

1. Open “Users” > “Approvals”.
2. Press “Approve” or “Deny”.

Nobody can approve their own request, and a request lapses after 24 hours. After an export is approved, the person who asked for it presses “Send again”.

## Export spaces and user data

1. For a space, choose “Export…” in its menu under “Spaces”; several spaces can be selected together. For a person, open them and press “Export this person’s data…”.
2. When it is ready, download it under “Exports”.

**What an export of a person holds**: the spaces that the person owns alone, with no other members. Organization administrators get those of their organization, never the personal space. Site administrators also get the personal space. Spaces that others are in are not included; export them under “Spaces”. The person's account data is not part of the export.

The file is a zip with the files of the spaces and the addresses of their remote repositories, without passwords or tokens. Other people's drafts that are not saved as a version are left out. Files are removed after 7 days by default.

## Set how long audit records are kept

Site administrators set this under “Audit log” > “Settings”:

| Setting | Default |
| --- | --- |
| How long audit rows are kept (0: no age limit) | 90 days |
| Audit rows kept in all | 100,000 |
| How long rows of the optional categories are kept | 30 days |

By default a row is removed only when it is both older than the days and beyond the newest rows. Rows of the optional categories (sign-ins that succeeded, reads, downloads, and API calls) are also removed when they are older than “How long rows of the optional categories are kept”. You can set the days for each category. Except for “How long audit rows are kept”, these settings are in the group “Retention”. Another setting, “How long records of views and exports are kept at least”, can only be made stricter by organizations.

**Note**: “Purge rows…” in the menu of the log deletes records at once, whatever these settings say. Deleted records cannot be restored.

Related pages: [Manage an organization](admin-organization.md), [Privacy policy](privacy.md), [Manage the site](admin-site.md).
