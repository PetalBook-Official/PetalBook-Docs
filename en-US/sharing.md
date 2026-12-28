---
title: Sharing and members
---

[简体中文](../zh-CN/sharing.md)

To use a set of notes with other people, create a [shared space](spaces.md#create-a-shared-space) and make them members.

A personal space cannot have members. To let someone see only one page, see [Share a single page](#share-a-single-page).

To add, invite, or remove members, or to change their roles, you must be an owner of the space or have a role that includes managing members. Everyone who can read the space can see the list of members.

The list is under “Space settings” > “Members”. On a computer, “Space settings” (“Space settings…” on a Mac) is at the bottom of the list of spaces at the top of the sidebar. On a phone, press “Me” in the bottom bar, then “⋯” beside the current space. If “Add” or “Invite” is missing, you do not have permission to manage members, or this is your personal space.

## Add members

**Note**: members see every page in the space and its history. Members with the role “Editor” can also change and delete pages.

What happens depends on whether the space belongs to an organization or to you (“Personal” in the list of spaces).

### A space of an organization: add at once

The person must be a member of the organization, and is added immediately.

1. Under “Members”, press “Add”.
2. Type at least two characters to search by name or username, and select one or more people.
3. Choose a role (“Editor” by default), then press “Add N” (N is the number of people selected).

### A space of your own: send an invitation

The person becomes a member only after accepting.

1. Under “Members”, press “Invite”.
2. Find and select one or more people. For people who share a space with you, type at least two characters of the name or username. For others, by default you must enter the whole username starting with @, or the whole email address.
3. Choose a role (“Editor” by default), then press “Invite N”.

When you invite an email address:

- You cannot make the person an “Owner” yet. You can change the role after they join.
- If the server can send mail, they receive an email. If the server does not take registrations, only people with an account can accept.
- The invitation expires after 30 days.

There is a limit on looking up people you do not know by username and on inviting email addresses, by default 50 an hour in total. When you reach it, try again later.

### Other ways to add people

- **From Home**: press “Share” at the top right, then “Add people by name or username”. Here the role is “Viewer” by default.
- **Many people at once**: choose “Import CSV” in the “Add” or “Invite” window. Write one person on each line: the username or email address, a comma, and the role, for example `bob,viewer`. The role is `owner`, `editor`, or `viewer`. Press “Check”, review the result, then press “Add N rows”.

### See and withdraw invitations

After you send an invitation, “Invited” appears above the list of members. Only people who manage the members see it. Press it to see the invitations, then open “More actions” in a row:

- “Withdraw invitation…”: the person can no longer join with this invitation.
- “Send again”: for email invitations only. Wait at least 10 minutes between emails. Each invitation can be sent at most 5 times.

If someone declines an email invitation, it still shows here as waiting for an answer. If the person who sent an invitation is no longer an owner of the space, the invitation is no longer valid.

## Accept an invitation

Invitations appear in [Activity](notifications.md). On a computer, press the bell button at the upper right. On a phone, press “Activity” in the bottom bar. Press “Accept” or “Decline”. You can also answer under “Invitations” at the top of “All spaces”. The link in an invitation email opens that page.

If an invitation was sent to an email address, your account must have that address, verified. You can add it under “Settings” > “Profile”.

**Note**: after you accept such an invitation, the inviter and others who manage the space see that the address is yours, and see your name and username.

If you do not want any more invitations from someone, choose “Block…” in the menu beside the invitation.

## Change a role

In the member’s row, press the current role and choose “Owner”, “Editor”, or “Viewer”. For what each role can do, see [Spaces](spaces.md#roles-of-members). The change takes effect at once.

If you give up your own ownership, you are asked to confirm, and only another owner can give it back. A space must keep at least one owner.

## Remove a member

1. In the member’s row, open “More actions” and choose “Remove…”.
2. Press “Remove”.

After that:

- The person can no longer open the space as a member. If a group they are in is also in the space, they still have access through the group.
- The person can still open pages that were shared with them by name. To end that, see [Share a single page](#share-a-single-page).
- What they saved to pages stays in the space.
- Drafts of theirs that were not yet saved as a version are not written to the page and are not deleted. They are saved to the page only if the person can edit the space again.
- When an administrator exports the space, the text of these drafts is left out, but attachments used in them can be included.

To leave a space yourself, see [Leave a space](spaces.md#leave-a-space).

## Share a single page

You can share one page with certain people without letting them see the rest of the space. This also works for pages in your personal space. You must be allowed to manage members.

1. Open the page and press “Share” at the top right. On a phone, you may see only its icon. If there is no icon, choose “Share…” in “More actions” (⋯) at the top right.
2. Press “Add people by name, email, or username”, then find and select the person. In a space of an organization, you can find members of the organization by name. For others, enter the whole username starting with @, or the whole email address.
3. Under “Access”, choose “Can read” (the default) or “Can edit”, then press “Share”.

People added by name or username see an update in Activity and can open the page at once. People invited by email address must accept first, and the invitation expires after 30 days. They find pages and invitations under “Shared with me”, which is in the sidebar on a computer and on Home on a phone.

To end the access, open “Share” again, press the person’s access, choose “Remove access…”, and confirm. For an invitation that is not accepted yet, choose “Withdraw invitation”.

An administrator can forbid sharing with people outside the organization, or let them only read.

## Add a group to a space

A group is a set of people made by an administrator. When you add a group to a shared space, everyone in it gets the role of the group, without having to accept an invitation. A person with several roles has the permissions of all of them together.

- **Add**: in the “Groups” part of “Members”, press “Add”, find the group by name, and choose a role (“Viewer” by default).
- **Change the role**: press the role in the row of the group.
- **Remove**: open “More actions”, choose “Remove…”, and press “Remove”. People who had access only through the group can no longer open the space. Their drafts are kept.

Press “Show everyone” to see each person who can reach the space, and whether that comes from their own role or from a group.

## See and manage your groups

Open “Settings” > “Profile”. “My groups” lists the groups you are in. An ordinary member of a group cannot leave it; contact an administrator.

If you administer a group, “Settings” also has “Groups”, where you can see its people and the spaces it is in. For a local group you can also press “Add” to add people, or choose “Remove” in a person’s “More actions”. A group synced from sign-in cannot be changed by hand.

**Note**: here, “Remove” and “Leave this group” take effect at once, without asking. The access the person had through the group ends.

Related pages: [Spaces](spaces.md), [Activity](notifications.md), [Accounts](accounts.md).
