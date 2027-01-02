---
title: Sharing and members
---

[简体中文](../zh-CN/sharing.md)

To use a set of notes with other people, create a [shared space](spaces.md#create-a-shared-space) and make them members. You can also let people use a whole space without making them members: see [Share a whole space](#share-a-whole-space).

A personal space cannot have members. To let someone see only one page, see [Share a single page](#share-a-single-page). To send a page or save content from another app, see [Send a copy of a page](#send-a-copy-of-a-page) and [Save content from other apps](#save-content-from-other-apps).

To add, invite, or remove members, or to change their roles, you must be an owner of the space or have a role that includes managing members. People who can read the space can see the list of members, except those who have the space only by its link.

The list is under “Space settings” > “Members”. See [Open settings](settings.md#open-settings) for how to open them. If “Add” or “Invite” is missing, you do not have permission to manage members, or this is your personal space.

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

- **From the space menu**: press the name of the space at the top of the sidebar, then “Invite…” or “Add people…” under the name of the current space.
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
- If the space is [open to the organization](#open-the-space-to-your-organization), or the person opened [its link](#open-the-space-by-a-link), they can still open it that way. To stop that, change “General access” or block them.
- The person can still open pages that were shared with them by name. To end that, see [Share a single page](#share-a-single-page).
- What they saved to pages stays in the space.
- Drafts of theirs that were not yet saved as a version are not written to the page and are not deleted. They are saved to the page only if the person can edit the space again.
- When an administrator exports the space, the text of these drafts and the attachments that only they use are left out. If the export includes the full history, the attachments are in it.

To leave a space yourself, see [Leave a space](spaces.md#leave-a-space).

## Share a whole space

You can let people who are not members read a whole shared space, or read and edit it. This covers all its pages, also pages added later. A personal space cannot be opened this way.

To change it, open “Share” at the top right of Home, or “Space settings” > “Members”, and find “General access”. You must be allowed to manage members. For a link, you must also be allowed to manage the space. Owners can do both.

### Who may open the space

The first choice says who, the second what they can do: “Can read” or “Can edit”.

| Choice | Who can use the space besides its members |
| --- | --- |
| “Members of the space only” | Nobody |
| “Everyone in …” | Everyone in the organization of the space. Not there if the space belongs to no organization |
| “Anyone signed in with the link” | Anyone with an account on this server who has the link, and everyone in the organization of the space |

Nobody can open a whole space without signing in. A person whose organization role is “Viewer” can only read the organization’s spaces, also with “Can edit”.

When you let more people in, or let them do more, you are asked to confirm. When you narrow the access, it takes effect at once.

When you create a space in an organization, you can choose its general access there too, except the link. The administrator decides what a new space starts with.

### Open the space to your organization

Choose “Everyone in …”, then confirm with “Open” (to read) or “Allow” (to edit). People in the organization can open the space by its address, which “Copy link” copies. They can also find it in “All spaces”, under “Open to the organization”. It does not appear in their list of spaces until they add it.

### Open the space by a link

1. Choose “Anyone signed in with the link”.
2. Confirm with “Turn on link” (to read) or “Allow” (to edit).
3. Press “Copy link” in the window opened by “Share”, and send the link to people.

**Note**: a link can be passed on to others.

In that window you can also:

- set when the link stops working, under “Ends”
- press “Replace link”: the current link stops working, also for people who already opened it
- see who opened the link, and press “Block” for someone who should no longer open the space by any link of it. What they have as a member stays

If you choose a narrower access, the link is gone. If you turn a link on again later, it is a new one.

### What people who come by the link can do

They sign in and open the link. A notice at the top says whether they can read or edit by the link. They are told that the people who manage the sharing can see that they opened it. People in the organization of the space are not listed there.

| With | They can |
| --- | --- |
| “Can read” | Read and search all pages and open their attachments. They do not see the history |
| “Can edit” | Also add, change, move, and delete pages and folders, manage tags and views, upload files, and see the history |

They do **not** see the list of members and groups, where the space is stored and how it syncs, its publishing, or its settings. They cannot export or import the space. Whether they can print or copy a page follows the [export setting](export.md) of the space. They see the name of who last edited a page.

The link does not work with API tokens or third-party apps, and the space cannot be kept on a device for offline use.

### Add a space to your list

Opening a space does not add it to your list. To add it, press “Add to my spaces” in the notice at the top. It then appears in your list of spaces and in [searches of all spaces](search.md#search-all-spaces). If you belong to an organization, a space of another organization that you came to by a link is listed under “Personal”. Adding a space does not make you a member.

To take it out of your list, press “Remove from my spaces” in “All spaces”.

Spaces you opened by a link are also under “Shared with me”. There, “Remove from my list” gives up what the link gave you. Open the link again to get it back.

### Limits on changes through a link

People who edit through a link, and are not members or in the organization of the space, have limits:

- In one space, each person can make 60 changes an hour and add 100 MB a day. A change is one saved page, folder, or setting.
- Deleting or moving a page counts as 5 changes. Renaming or removing a tag counts once for each page that has it.
- Across all spaces and pages shared by link, one person can make 200 changes an hour and add 200 MB a day. All such people together can make 600 changes an hour and add 500 MB a day in one space.
- One action can delete or move at most 12 pages, and change the properties or tags of at most 60.
- When the storage of the space is 90% full, they can no longer save changes.

When a limit is reached, the message says so. Text is kept and saved later. If an action has too many pages, choose fewer pages.

Administrators can limit who may open spaces and pages, and who may edit; see [Limit how spaces and pages are shared](admin-organization.md#limit-how-spaces-and-pages-are-shared). If a choice cannot be picked, the list says why.

## Share a single page

You can share one page with certain people without letting them see the rest of the space. This also works for pages in your personal space. You must be allowed to manage members.

1. Open the page and press “Share” at the top right. On a phone, you may see only its icon. If there is no icon, choose “Share…” in “More actions” (⋯) at the top right. Stay on “Share a link”.
2. Press “Add people by name, email, or username”, then find and select the person. In a space of an organization, you can find members of the organization by name. For others, enter the whole username starting with @, or the whole email address.
3. Under “Access”, choose “Can read” (the default) or “Can edit”, then press “Share”.

People added by name or username see an update in Activity and can open the page at once. People invited by email address must accept first, and the invitation expires after 30 days. They find pages and invitations under “Shared with me”, which is in the sidebar on a computer and on Home on a phone.

To end the access, open “Share” again, press the person’s access, choose “Remove access…”, and confirm. For an invitation that is not accepted yet, choose “Withdraw invitation”.

An administrator can forbid sharing with people outside the organization, or let them only read.

## Share a page with a link

Open “Share” and stay on “Share a link”. “General access” decides who can open the page besides the people you added:

| Choice | Who can open the page |
| --- | --- |
| “Only people with access” | People who can read the space, and people added to the page |
| “Everyone in …” | Everyone in the organization of the space. Not there if the space belongs to no organization |
| “Anyone signed in with the link” | Anyone with an account on this server who has the link |
| “Anyone with the link” | Anyone who has the link, without signing in |

When you choose anything that lets other people in, also choose “Can read” or “Can edit” in the field beside it (below it on a phone). “Anyone with the link” can only read, unless a site administrator has allowed more; see [Let people edit without signing in](#let-people-edit-without-signing-in). Before more people can open the page or do more with it, you are asked to confirm. People who edit only through this choice cannot change the title of the page.

Only people who manage the space, usually its owners, can choose the two kinds of link. This includes you in your personal space. All choices are available by default, but an administrator can limit them.

Press “Copy link” to copy the address. Where your device can pass content to other apps, “Send link” is there too (see the table in the next section). Copying or sending the address does not change who can open the page.

For a link you can also:

- set when it stops working, under “Ends”
- press “Replace link”: the current link stops working, also for people who already opened it
- see who opened it while signed in, and press “Block” for someone who should no longer open the page by a link

**Note**: a link can be passed on. People who open the page by it can also open the files the page uses.

### Let people edit without signing in

When a site administrator has turned on “People may edit pages without signing in”, you can let people who have no account (guests) change the text of a page. It is off by default, and an organization can decide against it.

1. Open “Share” and choose “Anyone with the link” under “General access”.
2. Choose “Can edit” in the field beside it, and confirm.

This is not possible for a page on the public site, or for a page in a space that is connected to a remote repository. A whole space always needs signing in.

Guests first see the page to read, and press “Edit” to change it. When many people are editing, they answer a question about a picture first.

- Guests can only change the text. They cannot change the title or the properties, or add files.
- Guests cannot add pictures from other sites, or add or change diagrams.
- Their changes are written into the page by themselves after they stop typing. When the page is busy, this can take longer.
- In the history, the author of these changes is “Guest”.

People with an account who sign in and open the same link can edit too, under their own name.

To stop this, choose “Can read” or a narrower access. It takes effect at once.

### Turn on and limit editing by guests

Site administrators find this in the administration under “Spaces” > “Settings”. Turn on “People may edit pages without signing in”. The limits that protect the server are in the group “Editing by guests”:

| Setting | Default |
|---|---|
| “Most guests editing one page at once” | 20 |
| “Most writes by guests in one space an hour” | 60 |
| “Most guests editing at once on the whole site” | 200 |
| “How long the record of guests’ edits is kept” | 30 days |

Organization administrators can set the first two lower for their organization, or turn editing by guests off. When as many guests are editing as may, new ones can usually only read. Changes past the hourly number wait and are written later. How often and how much one guest or one network address can send is always limited.

### Texts from guests that were not written

When the text of a guest conflicts with a change by somebody else, or the guest may no longer edit before it is written, it does not go into the page. It is not deleted at once either. The guest can open the page again in the same browser and copy it.

People who can edit the page see a notice at the top of it. Press “View” to open “Texts from guests”, then press one to read and copy it. Add what you need to the page yourself. “Space settings” > “Publishing” lists the texts of the whole space by page. Each text is kept for 30 days and shows the date on which it is deleted.

When too many texts are waiting, editing by guests pauses on the page or in the whole space. No text is lost. It resumes once some are deleted. It also pauses when guests have written as much into one page as they may; press “Resume editing by guests” in “Texts from guests” to go on.

## Send a copy of a page

A copy has the page as it is now, without later changes. Open “Share” and choose “Send a copy”. Then choose what to send:

- **“PDF” or “Print or save as PDF”**: laid out as it prints. If your app cannot make or print one, the choice is not there.
- **“Markdown” or “HTML”**: the page as last saved.
- **“Text”**: the title and the text without formatting. It is not offered if your browser or app cannot open the share panel of the system.
- **“Attachments”**: files used in the page, up to 20 at a time and 100 MB together.

What you can do with it depends on where you use PetalBook:

| Where | Link | Copy |
| --- | --- | --- |
| Android app | “Send link” opens the share sheet of the system | “Send” passes a PDF, a Markdown or HTML file, text, or attachments to another app. Markdown and HTML can also be downloaded |
| iPhone and iPad app | “Send link” opens the share sheet of the system | “Send” passes a Markdown or HTML file, text, or attachments to another app. Markdown and HTML can also be downloaded. The app offers no PDF |
| Browser that can open the share sheet of the system | “Send link” | “Send” passes text. Markdown and HTML are downloaded. For a PDF, press “Open print view” |
| Other browsers and the computer app | “Copy link” | Markdown and HTML are downloaded. For a PDF, press “Open print view”, if it is there |

If your organization does not allow exporting from the space, “Send a copy” shows only “Your organization does not allow exporting from this space.” You then cannot send, download, or print the page. You can still share a link. A page that you can open only because it was shared with you by a link or by name cannot be sent as a copy.

For folders and whole spaces, see [Export and print](export.md).

## Save content from other apps

In the Android app, you can save text, links, pictures, and other files from another app in PetalBook. The iPhone and iPad app and the computer app do not offer this.

1. In the other app, choose to share, then choose PetalBook.
2. Check the content. You can add text or remove files.
3. Under “Save to”, choose where it goes:
   - “Drop area”: for you only, and deleted after some time unless pinned. See [Drop area](drop-area.md).
   - “Inbox of …”: a new page in the inbox of a space.
   - “Choose a folder…”: a new page in a folder of your choice. Folders you used lately are listed too.
4. Press “Save”.

At first, files go to the drop area, and text and links to the inbox of your personal space. After that, PetalBook suggests your last choice. In a shared space, other members can see what you save.

- **Not now**: press “Not now” to decide later. The content stays on your device, and Home shows “Shared content not saved yet”.
- **Without a connection**: press “Save” as usual. The content stays on your device and is sent when there is a connection.
- **Not signed in**: the content stays on your device. Sign in to save it.

You can share up to 20 files at a time, each up to 100 MB and together up to 250 MB. A space can have a lower limit and may not take every [type of file](attachments.md#which-files-you-can-add). The app then says so, and you can remove the file or choose another place. The drop area takes text up to 20,000 characters.

## Add a group to a space

A group is a set of people made by an administrator. When you add a group to a shared space, everyone in it gets the role of the group, without having to accept an invitation. A person with several roles has the permissions of all of them together.

- **Add**: in the “Groups” part of “Members”, press “Add”, find the group by name, and choose a role (“Viewer” by default).
- **Change the role**: press the role in the row of the group.
- **Remove**: open “More actions”, choose “Remove…”, and press “Remove”. People who had access only through the group can no longer open the space. Their drafts are kept.

Press “Show everyone” to see each person who can reach the space, and whether that comes from their own role or from a group.

## See and manage your groups

Open “Settings” > “Profile”. “My groups” lists the groups you are in. An ordinary member of a group cannot leave it; contact an administrator.

If you administer a group, “Settings” > “Organizations” also has “Groups you administer”, where you can see its people and the spaces it is in. For a local group you can also press “Add” to add people, or choose “Remove” in a person’s “More actions”. A group synced from sign-in cannot be changed by hand.

**Note**: here, “Remove” and “Leave this group” take effect at once, without asking. The access the person had through the group ends.

Related pages: [Spaces](spaces.md), [Export and print](export.md), [Activity](notifications.md), [Accounts](accounts.md).
