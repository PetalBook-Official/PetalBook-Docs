---
title: Manage storage
---

[简体中文](../zh-CN/admin-storage.md)

This page explains how administrators check storage use, set limits, choose which files can be attached, and choose where spaces and attachments are stored.

Open “Administration” > “Storage & sync”. Some steps are under “Administration” > “Settings”. Site administrators can do everything on this page. Organization administrators see the usage of their organization, connect its GitHub, choose where its new spaces and their attachments go, choose which files can be attached, and move its spaces.

## Check storage use

- **Usage**: disk, spaces, and pages of each person. Site administrators also see those of each organization. They are measured in the background, so the figures can lag.
- **Usage and waits** (only in an organization): what the organization uses in all, and the spaces that are waiting.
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

## Choose which files can be attached

1. Open “Settings” > “Storage” and find “Allowed attachment types”.
2. Choose a value:

| Value | What can be attached |
| --- | --- |
| “All types” | Any file, also one without an extension |
| “Only what a page can show” (default) | Pictures, audio, video, PDF, and plain text (.txt) |
| “Custom list” | The types you select. Press “Edit list”, select types or enter extensions under “Other types”, and press “Done”. At most 100 types |

3. Save the settings.

The value of the site applies to personal spaces and other spaces that belong to no organization, and to organizations that have not set their own. An organization administrator can set another value for the organization. By default any value is possible. A site administrator can use “Can lower levels change it” to allow only stricter values, or none.

The rule applies to everyone, administrators included, and to files added from then on. Existing attachments stay usable. The drop area and files that arrive through a connected Git repository are not affected. For what people see, see [Which files you can add](attachments.md#which-files-you-can-add).

**Note**: unless all types are allowed, the server also refuses some files whose content clearly does not match the extension. This is not a protection against harmful files.

## Add Git services

Site administrators only. People can connect a space to any Git server by address. For an account they connect once, set up the service under “Storage & sync” > “Connections”: GitHub through a GitHub App, and GitLab, Gitea, Forgejo, or Codeberg under “Hosts”.

1. On the Git service, create an OAuth application. Its callback address is shown in PetalBook once you have entered an ID.
2. In PetalBook, press “Add a host” and choose the “Kind of host”.
3. Enter the “Id”, “Host”, and optionally “Name people see”, then the “Client ID” and “Client secret” of the application.
4. Save. The server checks the host before it keeps anything.

The server needs a public address, and the list of allowed hosts on “Rules” must include the host. People then connect their account under “Settings” > “Connected accounts”.

## Hosts that cannot send contents on demand

To save room, the server fetches old versions of files from a remote repository only when someone asks for them. Some Git hosts cannot do this. By default, connecting a space to such a host is refused. A host that has not been checked yet is checked when a space is connected. Spaces that are already connected go on working.

To allow these hosts, set “Remotes that cannot sync partially” under “Settings” > “Storage” to “Allow: clone it in full”. The server then keeps a complete copy of each such repository, which takes more room. The site and each organization can set the value. For a host added under “Hosts”, its card shows under “Partial sync” whether it can. Spaces that are [required to have a repository](#require-repositories-of-their-own) cannot use such a host, whatever this setting says.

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

## Choose where attachments of new spaces go

Under “Settings” > “Storage”, set “Where attachments go”. The site and each organization can have a value. It applies when a new space is synced to a platform such as GitHub.

| Value | Where the attachments are |
| --- | --- |
| “In a separate attachments repository” (default) | In a second repository, named after the first with `-assets` at the end. The space itself stays small |
| “In the space's own repository” | Together with the pages |
| “In the site's bucket” | In the [bucket](#keep-attachments-in-a-bucket), if one is set up |

This does not apply to a space without a repository: its attachments are on the PetalBook server. Existing spaces do not change. Their owners can [move the attachments](git-sync.md#store-attachments-separately).

## Change where existing spaces are stored

1. Open “Storage & sync” > “To move”.
2. Press “Move” beside a space, or “Move all”.

Notes, drafts, links, and favorites stay as they are, and the old repositories are left unchanged. While [repositories are required](#require-repositories-of-their-own), a space in a repository of its own cannot move back to this server or the site’s storage. If the attachments of a space are on the PetalBook server and would stay there, you are asked to confirm this.

## Set server storage rules and budget

Site administrators only.

- On “Rules”, you can [require repositories of their own](#require-repositories-of-their-own), list the allowed hosts, and limit the size of spaces kept only on the server.
- On “Budget”, set the most disk the server may use. By default it is 80% of the disk. As use approaches it, the server first reclaims what affects people least; at the critical level new attachments and new spaces are paused. Saving text always works.

A space that exists only on the server is its only copy and is never removed.

## Require repositories of their own

A space in a repository of its own has a copy outside the server. Site administrators set how strongly this is asked for. Set up a platform under “Connections” first; see [Add Git services](#add-git-services). Where new spaces may sync must also allow a person’s own repository or the organization’s storage.

Open “Settings” > “Storage” and set “Requirement for repositories of one’s own”. You can also set “Requirement” under “Storage & sync” > “Rules”; there, “All spaces use their own repository” is listed only once it is already set.

### The four levels

| Level | What it means |
| --- | --- |
| “Unified storage” | Nothing is asked or suggested. Anyone can still connect a repository |
| “Recommend your own repository” (default) | Connecting is offered first and can be skipped |
| “New spaces use their own repository” | Spaces made from now on need one. Spaces that exist stay as they are |
| “All spaces use their own repository” | Existing spaces need one too, within the grace period |

Spaces in a repository of their own or in the organization’s storage meet the rule. Spaces on this server or in the site’s storage do not.

Beside the level you can set the “Platform” (“Any allowed host”, or one platform only). With one platform, spaces must be connected through its account connection; an address with a key or token does not count. Under the last two levels, hosts that cannot send file contents on demand are refused for new connections, whatever the [setting](#hosts-that-cannot-send-contents-on-demand) says.

### The grace period and the last day

“Grace period (days)” is 30 by default, from 0 to 365. A space has that many days from the latest of: when it was made, when the rule started, and when it lost its repository. For an account made ahead of time, the days of its personal space count from the first sign-in. With 0 days, a new space must be connected when it is created.

After the last day the space is read only until it is connected. Nothing is deleted. What members see is described in [When a repository of your own is required](git-sync.md#when-a-repository-of-your-own-is-required).

Under the last two levels, a space in a repository of its own cannot go back to the server or the site’s storage, also by moving it here.

### More time and exemptions

- **More time for everyone**: raise “Grace period (days)”. This moves all last days, and spaces whose new day is in the future can be written again. A lower number moves them earlier.
- **One person**: under “Users” > “All users”, open the person, turn on “Remote exempt”, and save. The spaces they own are not asked.
- **One space**: under “Spaces”, choose “Leave out of the remote requirement” in its menu. “Apply the remote requirement” undoes it.
- **Everyone, ending the rule**: choose one of the first two levels. Read-only spaces can be written again at once. If you require repositories again later, the spaces that exist then stay as they are under “New spaces use their own repository”.

Only site administrators can do these. There is no extension for a single space. The “Rules” tab shows how many spaces are in their grace period, past their deadline, and exempt. In “Spaces”, you can filter for “Past their deadline for a remote”.

### An organization’s own rule

See [Require repositories in your organization](admin-organization.md#require-repositories-in-your-organization).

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

A file removed from a space is deleted from the bucket 30 days later. The bucket and attachment repositories are not part of a [server backup](self-hosting-maintenance.md#what-to-back-up); protect them separately.

Related pages: [Usage and limits](usage.md), [Manage the site](admin-site.md), [Back up and check a server](self-hosting-maintenance.md).
