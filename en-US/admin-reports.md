---
title: Handle reports
---

[简体中文](../zh-CN/admin-reports.md)

This page explains how administrators review reports of content that breaks the rules, decide what to do, and configure report handling.

Open “Administration” > “Reports”. Site administrators handle reports to the site; organization administrators, and people given this permission through a custom role, handle those of their organization. See [Content rules](content-rules.md#how-to-report) for how people report.

## Review open reports

1. Choose “Open”. The reports due soonest are first, and late ones are marked “Overdue”.
2. Open a report to see the reason, how many times it was reported, what reporters wrote, and earlier reports.

Nobody handles a report about themselves or about a space they own. The only exception is a site with a single administrator, who still handles such reports sent to the site. Reports of child safety are due at once.

## Check the copy of reported content

A copy is taken when the report is sent, so the page may since have changed or been removed. For a page it holds the title and text of the last saved version and up to 10 images; for a public page, what was served. Press “Show images” to see them. Opening a report does not open the space.

## Take action or close without action

1. Press “Close report”.
2. Choose the actions, or none:

| Action | Who can use it |
| --- | --- |
| Send a warning | Site and organization |
| Take down the space’s public pages | Site and organization |
| Disable the space | Site and organization |
| Suspend the membership | Organization |
| Remove picture, name, and username | Site |
| Disable the account | Site |

Someone with a custom role also needs the permission for the action itself.

3. With any action, write a “Note”. The person concerned reads it.
4. Confirm.

The person concerned is told in Activity and, if their address is verified, by email. Reporters are told only whether action was taken. What the site does, only the site can undo.

## Withdraw a decision

1. Undo the action with its own control, for example enable the space again.
2. Open the closed report and press “Withdraw decision”.

This records the withdrawal and tells those who were notified. It does not undo anything by itself.

## Hold a report

Press “Hold” to keep a report and its copies longer than the normal time, and “Release hold” when it is no longer needed.

## Set the response time and contact address

Under “Reports” > “Settings”, open each line to change it:

| Setting | Default |
| --- | --- |
| Time to close reports | 72 hours (1 to 720) |
| How long a closed report is kept | 180 days (30 to 3650) |
| Word filter for public text and names | Refuse (organizations can only be stricter) |

The words of the filter are managed on the “Word filter” tab of “Reports”.

The contact address is the setting “How people reach the administrators”: an email address or an https page, empty by default. Site administrators set it under “Links” > “Settings”, and organization administrators under “Settings” > “General” in the sidebar.

## A report is missing

- Check the other scope: reports about public pages and publishers, about content outside an organization, and about child safety go to the site.
- A report about you or your space is not shown to you. If nobody else in the organization can handle it, it goes to the site.
- Look under “Closed”. A closed report is deleted after the time it is kept, unless it is held.

Related pages: [Content rules](content-rules.md), [Manage an organization](admin-organization.md), [View others' content, approvals, and the audit log](admin-approvals-and-audit.md).
