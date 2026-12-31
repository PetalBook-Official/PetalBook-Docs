---
title: Usage and limits
---

[简体中文](../zh-CN/usage.md)

This page explains how to check your usage, what happens when you exceed a limit, and what to do.

## Check your usage

Open “Settings” > “Storage”. On a computer, “Settings” is in the account menu at the bottom of the sidebar; on a phone, it is under “Me” in the bottom bar. In the app, then choose “Cloud”; a browser shows this part directly.

The ring shows how much your spaces take on the server, divided into “Pages and their history” and “Attachments”. If there is a limit, “Available” is shown too. Below are “Spaces” and “Pages”, written as used and limit where there is one.

“Your spaces” lists each space, largest first. Choose a space to see how much its pages and attachments take, and to open the space or its settings. Nothing can be deleted here.

- Only your spaces in the current organization are counted. In “Personal”, only spaces that belong to no organization are counted.
- A space counts only for its first owner. Spaces shared with you are not included.
- If the list says that a space “takes no cloud storage”, its pages still count.
- Attachments [kept on the PetalBook server](attachments.md#where-attachments-are-kept) count, even when the pages of the space are in a repository of your own. Removed attachments that can still be restored do not count.
- The server measures sizes and pages at intervals, so the figures can lag. The time of the last update is at the bottom of the page.

The [drop area](drop-area.md) has limits of its own. For the space taken on your device, see [Storage on your device](device-storage.md).

## What is limited

| Item | Default |
| --- | --- |
| Spaces you own | 3 in each organization; 3 in “Personal”, including your personal space |
| Disk | No limit |
| Pages | No limit |
| One file | 10 MB |

Administrators can change these values and set totals for a whole organization. At the limit on spaces you cannot create another; see [Spaces](spaces.md).

You receive a notification when you come near a limit of your own (80%) and when you exceed it. Notifications about the totals of an organization go only to its administrators. An email is also sent if the server sends mail.

## When you exceed the disk or page limit

The spaces that count toward the limit become read only, and a bar at the top gives the reason. If the total of an organization is exceeded, all its spaces become read only.

While a space is read only, you can read, search, export, and delete. Text you are editing is kept as a draft but cannot be saved as a version. You also cannot create spaces.

What you can do:

- **Page limit**: delete pages that are not needed. **Deleted pages cannot be recovered in the app**, so [export](export.md) what you want to keep first.
- **Disk limit**: deleting pages does not reduce disk use, because history is kept. If the attachments of a space are kept on the PetalBook server, [clean up unused attachments](attachments.md#clean-up-unused-attachments): removed files no longer count. You can also ask an administrator to delete a space that is no longer needed; its disk use is released at once.
- **Either limit**: ask an administrator to raise it. “What you can do” in the bar lists further ways.

Pages are counted again at the next measurement, which can take a few hours. Once usage is within the limit, the spaces can be edited again.

## A file is too large

An image or attachment over the limit for one file cannot be uploaded. Make it smaller or split it, or ask an administrator. See [Images and attachments](attachments.md).

Related pages: [Spaces](spaces.md), [Images and attachments](attachments.md), [Roles and permissions](permissions.md).
