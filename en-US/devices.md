---
title: Use PetalBook without a connection
---

[简体中文](../zh-CN/devices.md)

Without a connection, the app still opens. You can read what is kept on your device and write in the spaces that are kept there. **What you wrote and has not been sent stays on the device, and is sent when the connection returns.** Keep the app open so that it can send.

This page is about the PetalBook app with an account. If you use it without signing in, see [Use PetalBook without an account](without-account.md). In a browser, only text that has not been sent yet is kept on the device. Pages are not kept for reading offline.

## What is kept on your device

| What | Without a connection |
| --- | --- |
| A space with “Keep on this device” on | You can read and search it, and edit it if you have permission to edit |
| A page you opened before, in another space | You can read it, but not edit it |
| A page you never opened, in another space | It does not open |

A page you were already writing in stays editable, even if its space is not kept.

Opened pages take at most 50 MB, and the least recently used go first. By default, a page that is not opened for 1 month is removed. You can change the time in [Storage on your device](device-storage.md). Pages of an organization that does not allow offline copies are not kept.

## Keep a space on your device

1. Open the space.
2. Open the menu of the space. On a computer or tablet, press the space name at the top of the sidebar. On a phone, press “Me” in the bottom bar, then “⋯” beside the current space.
3. Choose “Keep on this device”.

On a phone, the first copy waits for Wi‑Fi. On a computer, it waits while the connection is metered. Attachments are downloaded when you open them. After your first sign-in, the app may also show the switch “Keep your personal space on this device”. It is on by default. If you do not want this, turn it off before you continue.

To stop keeping a space, choose “Keep on this device” in the menu again. If some changes are only on this device, the app asks first. **After you press “Remove and delete changes”, those changes cannot be recovered.**

If you do not see “Keep on this device”, your app does not offer it, your organization does not allow it, or you do not have a role in the space that lets you keep it.

## What you can do offline

In a kept space you can:

- read and search pages
- edit, create, move, and delete pages, and create, move, and delete folders
- add pictures and files, and open attachments already on the device
- see, add, finish, and remove to-dos of the space, and to-dos without a page

You need a connection to:

- sign in, or change account and security settings
- open an attachment that was not downloaded
- share, invite, publish, import, or export
- see earlier versions of a page
- change favorites, pinned pages, or the templates, types, and views of a space

## When your changes are sent

Changes are sent by themselves when the connection returns and the app is open. You do not need to press anything.

- In a kept space, if a page was changed both on your device and elsewhere, changes in different parts are combined. If both changed the same line or the same property, the page keeps the version on the server, your version is saved as a second page, and a message says so. Press “View changes”, compare them, and delete the one you do not need.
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
| “New”, “Moved”, “Deleted” in a list | This change is on the device and will be sent |
| “Not accepted” | The change is kept on the device and cannot be sent as it is |
| “Not saved, and not kept on this device” | Keep the page open and copy the text. Then free up room: see [Storage on your device](device-storage.md#when-your-device-is-full) |

In a narrow list, for example on a phone, the signs in the list are icons only. A triangle with an exclamation mark means “Needs attention” or “Not accepted”. The other icons mean that the change will be sent.

A page may show “This is the version from … on this device.” If “Updating…” follows, you can edit the page when the app has confirmed that it is current. If “You can edit it when the connection returns.” follows, wait for the connection.

## Sign out

On a computer or tablet, open the account menu at the bottom of the sidebar. On a phone, press “Me” in the bottom bar. Then choose “Sign out”.

**Signing out removes the kept spaces and the opened pages from the device.** Pages without an account are not touched.

If nothing is waiting to be sent, you are signed out. Otherwise the app asks what to do:

| Button | What happens |
| --- | --- |
| “Send first” | The app sends the changes, then signs you out. It cannot be used without a connection. If sending fails, you stay signed in and the app lists what was not sent |
| “Save as files” | Offered when changes belong to kept spaces. These changes are saved as files, then you are signed out |
| “Keep on this device” | Offered when none of the unsent changes belong to a kept space. The texts stay on the device and are shown only to you, after you sign in again |
| “Delete” | The listed changes are deleted and cannot be recovered |

Close the question to stay signed in.

## When a kept space is removed

- The app does not sign you out just because a device was offline for a long time. The server decides this when the device connects again.
- If your sign-in was ended elsewhere, sign in again. Unsent changes are not deleted for that reason alone.
- **When your account is permanently deleted, the copies on your device are deleted too, unsent changes included.**
- If a space is deleted or no longer shared with you, its copy becomes read-only and is removed after about 30 days. If the reason is that you are no longer a member of the organization, it is removed at once. A copy with unsent changes stays.
- An organization can stop allowing offline copies. The app then sends what is not sent and removes the copies of its spaces. If sending fails, the copy stays and becomes read-only.

Related pages: [Storage on your device](device-storage.md), [Use PetalBook without an account](without-account.md), [Get help and send feedback](support.md).
