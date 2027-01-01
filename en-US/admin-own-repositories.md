---
title: Require people’s own repositories
---

[简体中文](../zh-CN/admin-own-repositories.md)

This page explains how to recommend or require that people keep their notes and attachments in Git repositories of their own. Such a space has a copy outside the server.

Site administrators do this; an organization can only [set a rule for its own spaces](admin-organization.md#require-repositories-in-your-organization). Set up a platform under “Connections” first; see [Add Git services](admin-storage.md#add-git-services).

Open “Administration” > “Storage & sync” > “Rules”, choose a level under “Where notes and attachments are stored”, set the grace period and “Platform” as needed, and save. “Requirement for repositories of one’s own” under “Settings” > “Storage” is the same setting, without the preview described below.

## The four levels

| Level | New spaces | Existing spaces | What people see |
| --- | --- | --- | --- |
| “Unified storage” | Nothing asked | Nothing asked; earlier last days are removed | They can still connect a repository |
| “Recommend your own repository” (default) | Nothing asked | Nothing asked; earlier last days are removed | Connecting is offered first and can be skipped |
| “New spaces use their own repository” | Must connect within the grace period | Stay as they are, unless they lose their repository later | The personal space of a new account, and every space made from now on, must connect |
| “All spaces use their own repository” | Must connect within the grace period | Must move within the grace period | Every space of theirs that does not meet the rule has a last day |

Spaces in a repository of their own or in the organization’s storage meet the rule. Spaces on this server or in the site’s storage do not. “Platform” is “Any allowed host” or one platform only. With one platform, a space must be connected through an account of that platform; an address with a deploy key or a token does not count. The same holds for attachment repositories. Under the last two levels, new connections to [hosts that cannot send contents on demand](admin-storage.md#hosts-that-cannot-send-contents-on-demand) are refused.

Under the last two levels, a space that is in a repository of its own cannot go back to the server or the site’s storage.

## Attachments on their own

By default, attachments have the same level and grace period as notes. Turn on “Set attachments separately” to choose another level under “Where attachments are stored” and to set “Grace period for attachments (days)”. Turning on the switch alone changes nothing for anyone.

- Attachments meet the rule in a separate attachment repository. They also meet it inside the repository of a space whose notes are in a repository of their own or in the organization’s storage. Attachments on the PetalBook server, in the site’s bucket, or in the site storage organization do not.
- A space without attachments is not asked for them.
- Under the last two levels, a space that is asked cannot put its attachments in the bucket, and attachments already in your own repository cannot go back to unified storage.
- If notes are required and attachments are separately set to “Unified storage”, the site needs a [bucket](admin-storage.md#keep-attachments-in-a-bucket) first, so that attachments have a place.

## The preview before saving, and refusals

After you change a level, the grace period, the platform, or “Set attachments separately”, “After saving” appears before you save: how many spaces stay as they are, already use their own repository, must move (with how many users and organizations), or no longer have a last day, and the last day. With attachments set separately, “Notes” and “Attachments” are listed apart.

When the choice cannot be saved, the reason stands beside the chosen level:

| Message | What to do |
| --- | --- |
| “No platform is set up. Set one up under Connections first.” | [Add a Git service](admin-storage.md#add-git-services), or choose a platform that is set up |
| “The storage places under Settings leave no repository of one’s own. Allow one first.” | Let “Where new spaces may sync” include “Their own remote” or “The organization's own storage” |
| “Attachments are locked to the site’s bucket. …” or “Attachments are locked to stay with the notes. …” | Unlock “Where attachments go” |
| “The site has no bucket, so attachments would have no unified place. Set up a bucket first.” | [Set up a bucket](admin-storage.md#keep-attachments-in-a-bucket), or raise the level for attachments |

## The grace period and the last day

“Grace period (days)” is 30 by default, from 0 to 365. The days of a space count from the latest of: when it was made, when the rule started, and when it lost its repository. For attachments, also from when the space first had one. For an account made ahead of time, the days of its personal space count from the first sign-in. With 0 days, a new space must be connected when it is created, and its first attachment can be added only after that. The personal space of a new account is then read only until it is connected.

Changing the grace period moves all last days, except a later day given to one person or organization. Going from new spaces to all spaces, or changing the platform, starts the days again.

Owners learn of the last day in their notifications, and also by email if their address is verified: at the start (not under “New spaces use their own repository”), 7 days and 1 day before the last day (if the grace period is longer than that), after it, and when an administrator prolongs it for them. Under “New spaces use their own repository”, a space without pages is not reported. For the spaces of an organization, its administrators are told.

After the last day nothing is deleted, and a repository can always be connected:

- **Notes**: the space is read only until it is connected.
- **Only attachments are late**: pages can be edited as before. Attachments cannot be added or replaced, also not by an import. They can still be removed and restored, read, and exported. [Automatic cleanup](attachments.md#clean-up-unused-attachments) waits.

What members see is described in [When a repository of your own is required](git-sync.md#when-a-repository-of-your-own-is-required).

## More time and exemptions

Only site administrators can do the following.

- **More time for everyone**: raise “Grace period (days)”. Spaces whose new day is in the future can be written again. A lower number moves the days earlier.
- **More time for one person or organization**: see [Who is not done](#who-is-not-done).
- **Exempt one person**: under “Users” > “All users”, open the person, turn on “Remote exempt”, and save. The spaces they own are not asked.
- **Exempt one space**: under “Spaces”, choose “Leave out of the remote requirement” in its menu. “Apply the remote requirement” undoes it. A single space cannot be given more time.
- **End the rule for everyone**: choose one of the first two levels. Read-only spaces can be written again at once. If attachments are set separately, change their level too. If you later choose “New spaces use their own repository” again, the spaces that exist then stay as they are.

“Rules” shows how many spaces are in their grace period, past their deadline, and exempt. In “Spaces”, you can filter for “Past their deadline for a remote”.

“Spaces on their own storage are exempt” on “Rules” (on by default) is about another setting: the new spaces of an organization that has its own storage target are not bound by the site’s default or lock for “Where attachments go”. It does not free anyone from the levels above.

## Who is not done

Site administrators only. “Storage & sync” > “Not done” shows how many spaces are done, and the “Users” and “Organizations” that still have a last day. You can filter by “Notes” or “Attachments” and search by name. Each entry says what is missing, the number of spaces, the last day, and, where it applies, “move failed”, “never signed in”, “prolonged”, or “no administrator”.

To give one person or organization more time:

**Note**: this cannot be taken back.

1. In the menu of the entry, choose “Prolong…”.
2. Enter the “New last day”, later than the present one.
3. Press “Prolong”.

For a person, the day applies to the personal space and to the spaces they own outside any organization; for an organization, to all its shared spaces. It covers notes and attachments, and also spaces that get a last day later. Read-only spaces can be edited again at once, and those concerned are told.

Related pages: [Manage storage](admin-storage.md), [Sync with a Git repository](git-sync.md), [Manage an organization](admin-organization.md).
