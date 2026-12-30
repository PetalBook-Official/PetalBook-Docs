---
title: Storage on your device
---

[简体中文](../zh-CN/device-storage.md)

To free up room, open “Settings” > “Storage” in the app, choose “This device”, and press “Clear cache”.

**Cached items stay on the server and are downloaded again when you open them. Changes that are not sent are kept.** Until they are downloaded again, the cleared items cannot be opened without a connection.

On a phone, press “Me” in the bottom bar, then “Settings”. On a computer or tablet, open the account menu at the bottom of the sidebar and choose “Settings”. When you are signed in, “Storage” has two parts, “This device” and “Cloud”. This page is about “This device”, which is in the app only. A browser has only “Cloud”: what you use on the server and its limits. See [Usage and limits](usage.md). “Remove automatically”, “Maximum cache size”, and kept spaces appear only if your app can keep spaces on the device.

## What the ring shows

The ring shows how much PetalBook uses on this device. Beside or below it, you usually see the share of the device’s storage and how much the device has available. Kinds that take nothing are not shown. “At least” means that something could not be counted.

Caches, which you can clear, are listed under “Cache”, content left by other accounts under “Other accounts”, and the rest under “Kept on this device”.

| Kind | What it is |
| --- | --- |
| “Downloaded attachments” | Attachments you opened, and pictures shown in pages. Cache |
| “Recently opened pages” | Pages kept for reading offline. Cache |
| “Kept spaces” | Text of the spaces kept on this device |
| “Changes only on this device” | What is not on the server |
| “Pages without an account” | Pages written in the phone app without an account |
| “Content left by other accounts” | What other accounts that signed in here left on this device. See [Content left by other accounts](#content-left-by-other-accounts) |

The app itself, its updates, and files you saved are not counted.

## Clear the cache

1. Under “Cache”, clear the checkbox of what you want to keep. The ring then leaves it out.
2. Press “Clear cache”. The button shows about how much it frees. If it is unavailable, there is nothing to clear.
3. Press “Clear cache” again to confirm.

## Why less may be freed

The size on the button is an estimate, and the ring also counts things that clearing never removes. The following stay:

- changes that are not sent, drafts included
- the attachments of a space that has something not sent, or that the server no longer provides to you
- an opened page with text that is not sent
- kept spaces and pages made without an account, which are not cache
- content left by other accounts, which has a button of its own

Send your changes first, then clear the cache again. To send, connect to the internet and keep the app open.

## Remove automatically

Under “Remove automatically”, choose “After 1 week”, “After 1 month”, “After 3 months”, or “Never” for “Downloaded attachments” and for “Recently opened pages”. What is not opened for that long is removed. By default, attachments are never removed for their age, and opened pages go after 1 month.

## Maximum cache size

Move the slider under “Maximum cache size”. When the downloaded attachments are larger, the least recently used go first. By default the limit is 500 MB on a phone and 1 GB on a computer. You can also choose “No limit”.

If you choose more than the default and your device has less than 1 GB free, attachments above the default are removed as well.

## Spaces

The “Spaces” list shows the largest first. If there are more than 5, press “View all …” for the others. Press a space to see it or remove it.

**For a kept space**, press “Remove” to take it off this device. Its pages and attachments stay on the server, but you can no longer open it without a connection. If it has changes that are not sent, you cannot remove it here. Press “View changes” to see them. Connect to the internet, and remove the space when they have been sent. A space that is no longer shared with you, or that the server no longer provides, cannot be removed here either; the app explains why. If a space is no longer shared with you and holds changes that can no longer be sent, press “Save as files”.

## Content left by other accounts

When someone signs out, content that was not sent can stay on the device. It is shown only to that person, after they sign in here again. If there is such content from accounts other than yours, “Other accounts” shows “Content left by other accounts” and its size. The app does not say whose it is.

**Clearing deletes the changes these accounts have not sent. They cannot be recovered.** Content on the server is not affected. If one of the accounts is yours, sign in with it first to send its changes.

1. Under “Other accounts”, press “Clear content”.
2. Press “Delete” to confirm.

If you see “Some content could not be cleared. Try again later.”, the rest is still on the device. For what happens to your own content when you sign out, see [Sign out](devices.md#sign-out).

## When your device is full

Saving, adding files, and creating may be refused. Reading, exporting, and deleting still work.

1. Keep the open page open. Copy any text the app says is not saved.
2. Open “Settings” > “Storage” and press “Clear cache” under “This device”.
3. Remove kept spaces you do not need offline.
4. Free up room in the settings of your device, for example by removing other apps or large files. Do not delete PetalBook or clear its data: this deletes unsent changes and pages made without an account.
5. Go back to the page, press the save state icon at the top, and press “Try again” or “Try now”.

Related pages: [Use PetalBook without a connection](devices.md), [Get help and send feedback](support.md).
