---
title: Sync with a Git repository
---

[简体中文](../zh-CN/git-sync.md)

This page explains how to keep the files of a space in step with a Git repository of your own.

Sync works both ways. Changes saved in PetalBook are sent to the repository, and changes made in the repository come back. The repository holds pages as Markdown files in folders, attachments under `assets/` (unless they are [kept elsewhere](attachments.md#where-attachments-are-kept)), and space settings in `.petalbook/`. Drafts not yet saved as a version and empty folders are not written.

Only an owner of the space can set this up, under “Space settings” > “Sync”. A personal space can be connected too.

## When a repository of your own is required

A site can require spaces to be kept in a Git repository of their own. A space that already is, or is kept in the organization’s storage, meets this. A space kept on the PetalBook server or in the site’s storage does not. Attachments can be asked about separately, see [When attachments are past the last day](#when-attachments-are-past-the-last-day).

### Until the last day

A notice at the top gives the last day. Everyone in the space sees it. Until then you can work as usual.

- **Owners** see “No repository: read-only after …” and the button “Connect”.
- **Other members** see “Read-only after … unless the owner connects a repository.”

The notice can be closed; it comes back the next day.

### After the last day

The space is read only. The notice at the top cannot be closed: owners see “Read-only until a repository is connected.”, and other members see “Read-only until the owner connects a repository.”

- **Still works**: opening, reading, and searching pages. Text you type is kept as a draft. Connecting a repository.
- **Does not work**: saving versions, and creating, changing, moving, or deleting pages and files.

**Nothing is deleted**, neither on that day nor later. Connect the space and you can write again at once.

There is no button to ask for more time. An administrator can give all spaces more time, or exempt you or one space; see [More time and exemptions](admin-own-repositories.md#more-time-and-exemptions).

### When attachments are past the last day

Attachments can have their own requirement and last day. When only attachments are late, pages can be edited as before, but attachments cannot be added or replaced. If you try to add one and you can manage the space, you see “Connect an attachment repository first.” and the button “Connect”. Removing attachments, reading, and exporting are not affected. Connect an [attachment repository](#store-attachments-separately); once the files are there, you can add attachments again. If the site accepts only one platform, the attachment repository has to be connected through an account there, and the window offers only that way. A repository that is already connected with an address and a token does not count: [change how it is connected](#change-the-attachment-repository), or move the attachments from the [card on the home page](#move-several-spaces-at-once).

### Move several spaces at once

When your personal space, or a space you own outside any organization, has a last day, the home page under “Personal” shows a card. It says how many spaces have to move, the last day, and what happens after it. To move them from the card, you need an account on a platform that can create repositories. To use a repository address with a deploy key or a token, [connect the spaces one by one](#connect-step-by-step).

1. Press “Start moving” on the card.
2. Choose the account under “Move to”. If you have not connected one, press the connect button (for example “Connect GitHub”) and authorize. This opens the settings; afterwards return to the home page and press “Start moving” again.
3. All spaces are selected at first; clear those you do not want. To change a repository name, press the pencil beside it (“Change name”).
4. Press “Move … spaces” or “Move attachments”.

**A moved space cannot return to unified storage.** The new repositories are private.

The move runs in the background: you can close the window and go on writing, and saving pauses only briefly at the final switch. Press “View” on the card to see how far each space is. Spaces that could not be moved come first, with the reason:

- Press “Retry”. If a repository with the same name exists, first press “Change name” and enter another.
- If the authorization of the account no longer works, press “Authorize again”, then come back and press “Retry”.
- If the history is incomplete, press “Open sync settings”, see [Start again with a new repository](#start-again-with-a-new-repository).
- If attachments are too large or missing, remove or replace the files listed, then retry.

A space that is still “Waiting” can be canceled with “Cancel”. You get a notification when all have ended. **Do not delete these repositories on the platform.** Before the last day, you can put the card away with “Hide for today”.

### Connect step by step

Press “Connect” in the notice. You can also choose “Help” in the account menu (on a phone, under “Me”), then “Connect your own repository, step by step”. The guide lists the steps and ticks those that are done:

1. **Connect your account** on the platform, for example GitHub: press “Connect” and authorize PetalBook there.
2. **Choose a repository**: press “Open sync settings”, then “Change” and “Your own repository”, and follow [Connect a repository](#connect-a-repository).
3. **Wait for the first sync.** This happens by itself.

If the guide names a platform, such as GitHub, the repository must be there and be connected [through GitHub](#connect-through-github). A deploy key or a token does not count then. Otherwise you can give a repository address without connecting an account: go to step 2.

A new space needs a repository too. Choose one under “Where it is stored”. A new space without one gets a last day. If the site gives no days, you have to connect it while you create it.

### Once it is connected

Under this rule, a space in a repository of its own cannot go back to the PetalBook server or the site’s storage, and cannot be disconnected. You can connect it to another repository with “Manage” and then “Edit connection settings”. Attachments likewise cannot go back to unified storage; you can only [change their repository](#change-the-attachment-repository).

## Connect a repository

1. Open “Sync”. Press “Change” and choose “Your own repository”.
2. Follow the steps and press “Next” after each. The repository can be empty or already have content.
3. Choose how PetalBook signs in:

| Way | What you do |
| --- | --- |
| “SSH deploy key” | Press “Generate deploy key”, add the public key to the repository as a deploy key, and tick “Allow write access” |
| “HTTPS token” | Create a token that can read and write this repository, and enter it (the “Username” can usually be left empty) |
| “GitHub” | Offered if the server has GitHub set up; see below |

4. Enter the “Repository address” (an `https://` or SSH address without a password) and the “Branch” (empty means `main`).
5. Press “Connect”. A long connection continues in the background, and you can leave the page.

Under the address, the page lists the Git services that are accepted here. A host that cannot send file contents on demand is refused by default, and nothing is connected; an administrator [can allow it](admin-storage.md#hosts-that-cannot-send-contents-on-demand), except for spaces that are [required to have a repository](#when-a-repository-of-your-own-is-required). Bitbucket access keys can only read and cannot be used.

If the attachments of the space are kept on the PetalBook server, they do not go into this repository. They either move to a second repository, named after the first with `-assets` at the end, or stay on the server until you connect one. In the second case, the page says so; press “Confirm and connect”.

If you know the values, choose “Advanced: fill in directly”. An administrator may allow only some hosts.

A space kept in the organization’s or the site’s storage must first be moved to “This server”. After a move, it may be some time before the space can be moved again. If attachments are stored separately, move them back into the space first.

## Connect through GitHub

1. Open “Settings” > “Connected accounts” and press “Connect GitHub”. Install and authorize the App on GitHub.
2. In the setup steps of the space, choose “GitHub” and then the access:

| Access | Meaning |
| --- | --- |
| “The GitHub App” | Uses the App installed where the repository is; it does not depend on one person staying connected |
| “My GitHub connection” | Syncs as you; it stops if you disconnect, lose the right to manage the space, or the connection expires |

3. Choose from the list, or enter `owner/name`, then finish the steps.

If an administrator added a GitLab or Gitea host, you can connect your account there under “Settings” > “Connected accounts” too, and then sync new spaces or spaces you already have to it.

When you create a new space, you can also choose “Sync to GitHub” under “Where it is stored”. Enter the “Owner” and “Name on GitHub”; “Private” is selected at first. By default, attachments go to a second repository, see [Store attachments separately](#store-attachments-separately).

## Check the sync status

The card under “Sync” shows where the space is stored and when it last synced. Press “Manage” for the state, the address and branch, and “Sync now”.

| State | Meaning |
| --- | --- |
| “OK” | Sync works |
| “Unreachable” | The repository cannot be reached |
| “Paused” | The history of the repository was rewritten |
| “Problem” | Something needs your action |

Changes made elsewhere arrive at once when the host notifies the server, and otherwise in about a minute. If you and someone else changed the same page, it is handled like any [editing conflict](editor.md#resolve-an-editing-conflict).

## Disconnect

1. Press “Manage”, then “Disconnect”.
2. Confirm with “Disconnect”.

The space is then kept on the server only, with its pages and history. The saved token or key is deleted, and the repository is not touched. A repository provided by the organization’s or the site’s storage cannot be disconnected this way. It is also refused while [a repository of your own is required](#once-it-is-connected). If attachments are stored separately, first move them back and disconnect their repository.

## The space and the repository both have content

| Situation | Result |
| --- | --- |
| The repository is empty | The history of the space is sent to it |
| The space never had a page or folder | It takes the content of the repository |
| One history contains the other | The older side catches up |
| Each has its own content | The connection is refused and nothing changes |

PetalBook does not merge two separate histories. In the last case, create a new space and connect that one to the repository.

## The remote is unreachable or reports an error

**Unreachable**: your changes are kept as drafts on the server, and are written and sent when the repository is back. Until then, saving versions, creating, moving, and deleting fail.

**Problem**: common causes are an expired token or one without permission, a deleted deploy key, a changed host key, or, with GitHub, access that has ended. Fix the cause, for example by connecting GitHub again or changing “Edit connection settings”, then press “Sync now”. The space can still be read, and drafts are kept.

## The remote history was rewritten

If the branch no longer contains what the server last synced, the space is paused: it is read only, and drafts are still saved. Choose one:

- Restore the old history in the repository, then press “Sync now”.
- Press “Accept the remote’s history”, then “Accept”.

**Note**: accepting removes from the space the commits (saved changes) that are on the server but not in the repository. Drafts are kept; where the page changed, you choose which copy to keep when you open it.

## Start again with a new repository

If the old repository is gone, for example deleted, or its access was taken away, connect the space to a new, empty repository. Usually its history moves there too.

Sometimes some earlier versions are not on the PetalBook server and can no longer be fetched. Then the new repository is not connected at first, and the button “Start again from the current version” appears:

1. Press it.
2. Read “Start again from the current version?” and press “Start again”.

All current pages, attachments in the space, settings, and drafts stay. **Earlier versions are lost, and this cannot be undone.** The history starts again from the current version.

The button appears only if the old repository says it is not there or refuses the access. If it just cannot be reached, try again later. The new repository must be empty. A repository that was only renamed or moved on the platform is usually found again by itself when it is connected through GitHub.

## Store attachments separately

Attachments can have a repository of their own, so that the main one stays small. An administrator may have fixed this setting.

**A new space** that you create with “Sync to GitHub” does this by default: “Sync attachments to a place of their own” is selected, and a second repository is created, named after the first with `-assets` at the end. Clear the checkbox to keep attachments with the pages. If the site has a bucket for attachments, you choose under “Where attachments go” instead.

**A space that you connected to a repository of your own** can have a second one added later. Until then, its attachments stay where they are: on the PetalBook server, or in the repository of the space.

1. Under “Sync”, press “Attachments”.
2. Choose “Through an account” and enter the “Repository (owner/name)” or choose it from the list. Or choose “Address and token” and enter both. Then press “Connect”. If the site accepts only one platform, you can only connect through an account there.
3. Files on the PetalBook server now move by themselves. To move files that are in the repository of the space, press “Move attachments” under “Move existing attachments”.

You can go on using the space during the move. If the connection drops, the move goes on by itself after a short time, from where it stopped, also after a restart of the server. If it still makes no progress after several tries, or if the token is refused, you see “The move failed”. Fix the cause and press “Try again”. Files that were already copied are not copied again.

### Bring attachments back

To bring the attachments back from a second repository, use “Move attachments back to the PetalBook server”; they then count toward your usage there. That repository stays unchanged, and you can then disconnect it. From a site’s bucket, use “Move attachments back into the space”; this one does not go on by itself after a failure, so press “Try again”. After a move, it may be some time before attachments can be moved again. When the attachment repository cannot be reached, attachments that are not cached show a placeholder, and uploads wait.

### Change the attachment repository

1. Under “Sync”, press “Attachments”, then “Change repository”.
2. Enter the new repository as you do [when you connect one](#store-attachments-separately), then press “Change”. The new repository must be empty.

If you enter the repository in use, only the way it is connected changes, and no file moves.

With another repository, the space switches only after every file is copied and checked; the old repository is not touched. Its history is not copied: files removed earlier, except those a cleanup removed in the last 30 days, are only there, so keep it if you may need them. If the change stops, press “Retry”. A space created at the organization’s or the site’s storage target cannot change its repository.

### When the old repository cannot be read

If the old repository just cannot be reached, try again later. If the platform says that it is not there or refuses the access, or if its history was rewritten and files are lacking, a question says how many files the server has no copy of.

**Note**: files without a copy will not be in the new repository.

To go on, press “Change anyway”. Missing files are listed in “Attachments” under “Missing files”. Upload a file again under the same name to put it back; no page changes. “Take off the list” only removes entries the server has no copy of, and touches no page or file.

Related pages: [Spaces](spaces.md), [Images and attachments](attachments.md), [Troubleshooting](troubleshooting.md#a-space-cannot-be-edited-or-synced).
