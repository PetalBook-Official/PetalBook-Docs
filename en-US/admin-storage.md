---
title: Manage storage
---

[简体中文](../zh-CN/admin-storage.md)

This page explains how administrators check storage use, set limits, and choose where spaces and attachments are stored.

Open “Administration” > “Storage & sync”. Site administrators can do everything on this page. Organization administrators see the usage of their organization, connect its GitHub, choose where its new spaces go, and move its spaces.

## Check storage use

- **Usage** (“Usage and waits” for an organization): disk, spaces, and pages of each person and organization, measured in the background, so the figures can lag.
- **Storage management**: what is stored on the server and where spaces are.
- **Budget** (site): how much of the disk budget is in use and by what.

## Set usage limits

For each person, set the values under “Settings” > “Limits”:

| Setting | Default |
| --- | --- |
| Spaces one person may own | 3 |
| Disk one person may use | No limit |
| Pages one person may have | No limit |

To change one person's limits, open “Usage” and press “Edit limits”. A site administrator sets the totals of an organization (people, spaces, disk, and pages) in “Organizations”, on the organization's “Plan and rules” tab. What happens at a limit is described in [Usage and limits](usage.md).

## Connect your organization's GitHub

The site must have a GitHub App set up under “Connections”.

1. Open “Storage & sync” > “GitHub”.
2. Enter the name of your GitHub organization and press “Install on GitHub”.
3. Confirm on GitHub.

The organization's spaces then sync only through this installation, never through a member's own GitHub account.

## Store new spaces in your GitHub organization

1. Connect GitHub as above.
2. Open “Storage & sync” > “Storage target”, choose the installation, optionally enter a “Repository name prefix”, and press “Use this installation”.
3. Under “Settings” > “Storage”, set “Where new spaces may sync” to “The organization's own storage”.

Each new space gets a private repository. Existing spaces do not move by themselves.

## Change where existing spaces are stored

1. Open “Storage & sync” > “To move”.
2. Press “Move” beside a space, or “Move all”.

Notes, drafts, links, and favorites stay as they are, and the old repositories are left unchanged.

## Set server storage rules and budget

Site administrators only.

- On “Rules”, you can require spaces to follow a remote repository (applies to new spaces or all spaces, with a grace period), list the allowed hosts, and limit the size of spaces kept only on the server. After the grace period such a space becomes read only; nothing is deleted.
- On “Budget”, set the most disk the server may use. By default it is 80% of the disk. As use approaches it, the server first reclaims what affects people least; at the critical level new attachments and new spaces are paused. Saving text always works.

A space that exists only on the server is its only copy and is never removed.

## Set up the site storage organization

Site administrators only. One GitHub organization can hold the spaces of the whole site.

1. Install the site's GitHub App on that organization.
2. Open “Storage & sync” > “Site storage organization”.
3. Enter the “Installation ID of the site’s App” and press “Use this installation”.

People can then use “Site storage” where the settings allow it. GitHub discourages using it as general storage and may limit a busy organization, so also keep [backups](self-hosting-maintenance.md).

## Keep attachments in a bucket

Site administrators only. The bucket can be any S3-compatible storage.

1. Open “Storage & sync” > “Attachment bucket”.
2. Enter the endpoint, region, bucket, and keys. Turn on path-style addresses if your service needs it.
3. Press “Save and check”. The keys are never shown again.
4. Set “Where attachments go” to “In the site's bucket” under “Settings” > “Storage”, or let owners move their space in its sync settings.

The bucket is not part of a server backup; protect it separately.

Related pages: [Usage and limits](usage.md), [Manage the site](admin-site.md), [Back up and check a server](self-hosting-maintenance.md).
