---
title: Manage storage
---

[简体中文](../zh-CN/admin-storage.md)

This page explains how administrators check storage use, set limits, choose which files can be attached, and decide where notes and attachments are stored. To recommend or require repositories of people’s own, see [Require people’s own repositories](admin-own-repositories.md).

Open “Administration” > “Storage & sync”. Site administrators can do everything on this page. Organization administrators see the usage of their organization, connect its GitHub, choose where its new spaces and their attachments go, choose which files can be attached, and move its spaces.

The settings are under “Storage & sync” > “Settings”, one line each. Use a switch on the line itself; for other values, open the line. A site administrator can also change “Can organizations change it”. An organization administrator does not see settings that the site has locked for them.

## Check storage use

- **Storage management**: what is stored on the server and where spaces are.
- **Usage**: disk, spaces, and pages of each person. They are measured in the background, so the figures can lag. Site administrators also see those of each organization, and how much of the disk budget is in use and by what. In an organization, “Usage and waits” shows what the organization uses in all, and how long people wait for spaces to be restored.

## Set usage limits

For each person, set the values under “Users” > “Settings”:

| Setting | Default |
| --- | --- |
| Spaces one person may own | 3 |
| Disk one person may use | No limit |
| Pages one person may have | No limit |

To change one person's limits, open “Usage” and press “Edit limits”. A site administrator sets the totals of an organization (people, spaces, disk, and pages) in “Organizations”, on the organization's “Plan and rules” tab. What happens at a limit is described in [Usage and limits](usage.md).

## Choose which files can be attached

1. Open “Storage & sync” > “Settings” and open the line “Allowed attachment types”.
2. Choose a value:

| Value | What can be attached |
| --- | --- |
| “All types” | Any file, also one without an extension |
| “Only what a page can show” (default) | Pictures, audio, video, PDF, and plain text (.txt) |
| “Custom list” | The types you select. Press “Edit list”, select types or enter extensions under “Other types”, and press “Done”. At most 100 types |

3. Press “Save N” (N is the number of changes).

The value of the site applies to personal spaces and other spaces that belong to no organization, and to organizations that have not set their own. An organization administrator can set another value for the organization. By default any value is possible. A site administrator can use “Can organizations change it” to allow only stricter values, or none.

The rule applies to everyone, administrators included, and to files added from then on. Existing attachments stay usable. The drop area and files that arrive through a connected Git repository are not affected. For what people see, see [Which files you can add](attachments.md#which-files-you-can-add).

**Note**: unless all types are allowed, the server also refuses some files whose content clearly does not match the extension. This is not a protection against harmful files.

## Choose where attachments of new spaces go

Under “Storage & sync” > “Settings”, set “Where attachments go”. The site and each organization can have a value. It applies when a new space is synced to a platform such as GitHub.

| Value | Where the attachments are |
| --- | --- |
| “In a separate repository” (default) | In a second repository, named after the first with `-assets` at the end. The space itself stays small |
| “In the space's own repository” | Together with the pages |
| “In the site's bucket” | In the [bucket](#keep-attachments-in-a-bucket), if one is set up |

This does not apply to a space without a repository: its attachments are on the PetalBook server. Existing spaces do not change. Their owners can [move the attachments](git-sync.md#store-attachments-separately).

## Change where existing spaces are stored

Here an organization administrator moves the spaces of the organization. For people moving their own spaces, see [Move several spaces at once](git-sync.md#move-several-spaces-at-once).

1. Open “Storage & sync” > “Not done” and find “To move”.
2. Press “Move” beside a space, or “Move all”.

Notes, drafts, links, and favorites stay as they are, and the old repositories are left unchanged. While [repositories are required](admin-own-repositories.md), a space in a repository of its own cannot move back to this server or the site’s storage. If the attachments of a space are on the PetalBook server and would stay there, you are asked to confirm this.

## Add Git services

Site administrators only. People can connect a space to any Git server by address. For an account they connect once, set up the service under “Storage & sync” > “Connections”: GitHub through a GitHub App, and GitLab, Gitea, Forgejo, or Codeberg through an OAuth application.

1. On the Git service, create an OAuth application. Its callback address is shown in PetalBook once you have entered an ID.
2. In PetalBook, press “Add” and choose the kind of host.
3. Enter the “Id”, “Host”, and optionally “Name people see”, then the “Client ID” and “Client secret” of the application.
4. Save. The server checks the host before it keeps anything.

The server needs a public address, and “Allowed hosts”, in “Own repositories” under “Storage & sync” > “Settings”, must include the host. People then connect their account under “Settings” > “Connected accounts”.

## Hosts that cannot send contents on demand

To save room, the server fetches old versions of files from a remote repository only when someone asks for them. Some Git hosts cannot do this. By default, connecting a space to such a host is refused. A host that has not been checked yet is checked when a space is connected. Spaces that are already connected go on working.

To allow these hosts, open “Storage & sync” > “Settings” and, in “Own repositories”, set “Connect repositories that must be downloaded in full” to “Allow: clone it in full”. The server then keeps a complete copy of each such repository, which takes more room. The site and each organization can set the value. For a host added under “Connections”, open its line: “Partial sync” shows whether it can. Spaces that are [required to have a repository](admin-own-repositories.md) cannot use such a host, whatever this setting says.

## Store new spaces in your GitHub organization

The site must have a GitHub App set up under “Connections”.

1. Open “Storage & sync” > “Connections” and, under “GitHub for the organization”, enter the name of your GitHub organization, press “Install on GitHub”, and confirm on GitHub. The organization's spaces then sync only through this installation, never through a member's own GitHub account.
2. On the same page, under “Storage target”, choose the installation, optionally enter a “Repository name prefix”, and press “Use this installation”.
3. Under “Storage & sync” > “Settings”, set “Where new spaces may sync” to “The organization's own storage”.

Each new space gets a private repository. Existing spaces do not move by themselves.

## Set up the site storage organization

Site administrators only. One GitHub organization can hold the spaces of the whole site.

1. Install the site's GitHub App on that organization.
2. Open “Storage & sync” > “Connections” and open the line “Site storage organization”.
3. Enter the “Installation ID of the site’s App” and press “Use this installation”.

People can then use “Site storage” where the settings allow it. GitHub discourages using it as general storage and may limit a busy organization, so also keep [backups](self-hosting-maintenance.md).

## Set the server's budget and limits

Site administrators only.

- Under “Storage & sync” > “Settings”, in “Own repositories”, fill in “Allowed hosts”, and limit the size of spaces kept only on the server under “Spaces without a remote”.
- Under “Storage & sync” > “Usage”, in “Site budget”, set the most disk the server may use. By default it is 80% of the disk. As use approaches it, the server first reclaims what affects people least; at the critical level new attachments and new spaces are paused. Saving text always works.

A space that exists only on the server is its only copy and is never removed.

## Keep attachments in a bucket

Site administrators only. The bucket can be any S3-compatible storage.

1. Open “Storage & sync” > “Connections” and open the line “Attachment bucket”.
2. Enter the endpoint, region, bucket, and keys. Turn on path-style addresses if your service needs it.
3. Press “Save and check”. The keys are never shown again.
4. Set “Where attachments go” to “In the site's bucket” under “Storage & sync” > “Settings”, or let owners move their space in its sync settings.

A file removed from a space is deleted from the bucket 30 days later. The bucket and attachment repositories are not part of a [server backup](self-hosting-maintenance.md#what-to-back-up); protect them separately.

Related pages: [Usage and limits](usage.md), [Manage the site](admin-site.md), [Back up and check a server](self-hosting-maintenance.md).
