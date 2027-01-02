---
title: Use PetalBook without a connection
---

[简体中文](../zh-CN/devices.md)

Without a connection, the app still opens.

You can read and edit pages you opened before. In spaces that are kept on your device, you can also create and organize pages. **What you wrote and has not been sent stays on the device, and is sent when the connection returns.** Keep the app open so that it can send.

This page is about the PetalBook app with an account. In a browser, only text that has not been sent yet is kept on the device. Pages are not kept for reading offline.

## What is kept on your device

| What | Without a connection |
| --- | --- |
| A space with “Keep on this device” on | You can read and search it, and edit it if you have permission to edit |
| A page you opened before, in another space | You can read it, and edit its text if you have permission to edit |
| A page you never opened, in another space | It does not open |
| A picture shown or an attachment opened before, in another space | It can usually be seen and opened, within the limits below |

In a space that is not kept, you can change the title, properties, and text of a page you opened before. You need a connection to add pictures or files, to move, delete, or share the page, to change its icon or cover, and to save a version. A few pages may still be read only, for example if what is on the device is incomplete. A single page that was shared with you does not open without a connection. Pages you deleted or moved on this device while connected also show that way in lists without a connection.

Opened pages take at most 50 MB, and the least recently used go first. By default, a page that is not opened for 1 month is removed. You can change the time in [Storage on your device](device-storage.md). A page with text that is not sent is not subject to these two limits. While there is no connection, nothing is removed for its age. Pages and files of an organization that does not allow offline copies are not kept.

Pictures and attachments have their own limits. Kept are pictures and covers that were shown in a page, and files opened by their link. Audio and video are not kept. A file can be up to 25 MB, and all of them together up to 200 MB. They share the [maximum cache size](device-storage.md#maximum-cache-size) with the attachments of kept spaces, so fewer are kept when little of it is left. On a metered connection they may not be kept. The copy on the device is used only while PetalBook cannot be reached.

## Keep a space on your device

1. Open the space.
2. Open the menu of the space. On a computer or tablet, press the space name at the top of the sidebar. On a phone, press “Me” in the bottom bar, then “⋯” beside the current space.
3. Choose “Keep on this device”.

On a phone, the first copy waits for Wi‑Fi. On a computer, it waits while the connection is metered. Attachments are downloaded when you open them. After your first sign-in, the app may also show the switch “Keep your personal space on this device”. It is on by default. If you do not want this, turn it off before you continue. If you skip or close it before you continue, the space is not kept.

To stop keeping a space, choose “Keep on this device” in the menu again. If some changes are only on this device, the app asks first. **After you press “Remove and delete changes”, those changes cannot be recovered.**

If you do not see “Keep on this device”, your app does not offer it, your organization does not allow it, or you do not have a role in the space that lets you keep it.

## What you can do offline

In a kept space you can:

- read and search pages
- edit, create, move, and delete pages, and create, move, and delete folders
- add pictures and files, and open attachments already on the device
- see, add, edit, finish, and remove to-dos of the space, and to-dos without a page

You need a connection to:

- sign in, or change account and security settings
- search a space that is not kept on the device
- open an attachment that is not on the device
- share, invite, publish, import, or export
- see earlier versions of a page
- change favorites, pinned pages, or the templates, types, and views of a space

## When your changes are sent

Changes are sent by themselves when the connection returns and the app is open. You do not need to press anything.

- In a kept space, if a page was changed both on your device and elsewhere, changes in different parts are combined. If both changed the same line or the same property, the page keeps the version on the server, your version is saved as a second page, and a message says so. Press “View changes”, compare them, and delete the one you do not need.
- In a space that is not kept, changes that others made to the same page meanwhile are combined with yours where possible. If they cannot be combined, the app asks you to choose. See [Resolve an editing conflict](editor.md#resolve-an-editing-conflict).
- A page that was deleted in one place and changed in the other is kept.
- If a change cannot be sent, a message gives the reason. Press “View changes”. The change stays on your device.
- If a message says that texts or files are “no longer in the space”, press “Save as files”. **They are deleted from the device 30 days after you save them or dismiss the message.**

## What the signs mean

| Sign | Meaning |
| --- | --- |
| “Not connected” | PetalBook cannot be reached. The app keeps trying |
| “This device has no network” | Check Wi‑Fi or mobile data |
| “This network may require you to sign in” | Complete the sign-in of the network, for example at a hotel, or use another network |
| “PetalBook is temporarily unavailable” | The fault is not on your device. The app keeps trying |
| “PetalBook is not responding” | A part of the app has stopped. This is not a network problem. If “Restart” is shown, press it |
| “Connected again” | PetalBook can be reached again |
| “Slow connection”, “The connection is unstable.” | You can go on working. Text stays on the device until it has been sent |
| “Saved on this device” | The text of the page is on the device and will be sent |
| “Not sent” | The text is kept on the device and will be sent |
| “Needs attention” | Open the page and review the text |
| “This file is not on this device. A connection is required to open it.” | The attachment is not kept on the device. Open it when the connection returns |
| “New”, “Moved”, “Deleted” in a list | This change is on the device and will be sent |
| “Not accepted” | The change is kept on the device and cannot be sent as it is |
| “Not saved, and not kept on this device” | Keep the page open and copy the text. Then free up room: see [Storage on your device](device-storage.md#when-your-device-is-full) |

In a narrow list, for example on a phone, the signs in the list are icons only. A triangle with an exclamation mark means “Needs attention” or “Not accepted”. The other icons mean that the change will be sent.

A page may show “This is the version from … on this device.” If “Updating…” follows, you can edit the page when the app has confirmed that it is current. If “You can edit it when the connection returns.” follows, wait for the connection. If nothing follows, you can edit the page.

## Sign out

On a computer or tablet, open the account menu at the bottom of the sidebar. On a phone, press “Me” in the bottom bar. Then choose “Sign out”. It is also at the bottom of the list in “Settings”.

**In the app, signing out removes the kept spaces, and the opened pages and files, from the device.** In a browser there are none to remove. Of your account’s content, only items that were not sent, that you did not delete, and that belong to no kept space can stay on the device. Display settings of this device, such as the language and colors, stay too.

In a browser and in the computer app, signing out needs a connection. Without one, you stay signed in and nothing is deleted.

If nothing is waiting to be sent, you are signed out. Otherwise you are asked what to do. The question names the first three items. Press “View all N” to see the others. In the app, when changes in kept spaces are among them, press “View changes” to see all of them.

| Button | Where | What happens |
| --- | --- | --- |
| “Send first” | App and browser | What can be sent is sent, then you are signed out. Items that cannot be sent from here stay on the device; if the list has changes in kept spaces, you are asked again about what is left. It cannot be used without a connection, or when nothing in the list can be sent |
| “Save as files” | App, when the list has kept spaces | The changes in kept spaces are saved as files, then you are signed out. Other items stay on the device |
| “Keep on this device” | Browser, and the app when the list has no kept spaces | The items stay on the device and are shown only to you, after you sign in there again |
| “Delete” | App and browser | The items are deleted and cannot be recovered, then you are signed out |

**To stay signed in, press × in the corner.** Nothing more is sent, and nothing is deleted.

- **If sending fails for something**, you stay signed in, and the question lists it with the reason. Press “Send again”, or choose another button. While changes are being sent, “Cancel” stops this, and you stay signed in.
- **“Delete” removes only what was there when you were asked.** When the list has kept spaces and anything was added or changed since, the app deletes nothing and asks again: “The list has changed. Please check it again.” When it has none, as always in a browser, you are signed out, and text written since then, for example in another window, stays on the device.
- **If the app cannot find out whether a kept space has changes that were not sent**, it says so and lists the space. If other changes are known, press the line “… more spaces could not be checked for changes that were not sent.” to see the names. “Delete” also deletes any changes in these spaces. If only such spaces are listed, “Send first” is not offered.
- **If the list says “Everything in …”**, the server no longer has this space, or you no longer have access to it. “Delete” then deletes all that is left of it on this device.
- **If the app cannot complete the sign-out**, it asks “Delete the data on this device and sign out?”. “Delete and sign out” deletes everything of your account on this device, and changes that were not sent are lost. “Stay signed in” deletes nothing. If you see this after pressing “Save as files”, the files may not have been saved: press “Stay signed in” and check first.

## When a kept space is removed

- The app does not sign you out just because a device was offline for a long time. The server decides this when the device connects again.
- If your sign-in was ended elsewhere, sign in again. Unsent changes are not deleted for that reason alone.
- **When your account is permanently deleted, the copies on your device are deleted too, unsent changes included.**
- If a space is deleted or no longer shared with you, its copy becomes read-only and is removed after about 30 days. If the reason is that you are no longer a member of the organization, it is removed at once. A copy with unsent changes stays.
- **If an organization administrator asks for an offline copy to be removed, it is deleted the next time the device connects, unsent changes included.** You are notified.
- An organization can stop allowing offline copies. The app then sends what is not sent and removes the copies of its spaces. If sending fails, the copy stays and becomes read-only.
- Pages and files opened in spaces that are not kept are removed when you sign out, when you lose access to the space, or when the organization does not allow offline copies.

Related pages: [Storage on your device](device-storage.md), [Get help and send feedback](support.md).
