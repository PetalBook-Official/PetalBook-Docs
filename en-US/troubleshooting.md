---
title: Troubleshooting
---

[简体中文](../zh-CN/troubleshooting.md)

Look up what happens, or the message you see.

## Cannot reach PetalBook

The app keeps trying to connect. When the top of the window says “Not connected”, you can also press “Try again”. Act on the message you see:

- “You are offline” or “This device has no network”: check Wi‑Fi or mobile data.
- “PetalBook cannot be reached”, or only “Not connected”: check your network, VPN, or proxy.
- “PetalBook cannot be reached through this network” or “This network may require you to sign in”: complete the sign-in of the network, for example at a hotel, or use another network.
- “PetalBook is temporarily unavailable”: the problem is not on your device. Try again later.
- “PetalBook is not responding”: wait a moment. If it does not recover, press “Restart”. If there is no such button, quit the app and open it again.

For what you can read and write offline, see [Use PetalBook without a connection](devices.md).

## Cannot sign in

- **“The username or password is wrong, or your sign-in has ended.”**: check what you typed, or [reset your password](accounts.md#forgot-your-password).
- **“Try again later.”**: wait, then try again.
- **“This account cannot sign in with a password. Use your organization’s single sign-on.”**: sign in with your company or school account.
- **“There is no way to sign in. Ask an administrator.”**: [contact an administrator](support.md#contact-an-administrator).
- **“This account must sign in with a passkey, which the app cannot use yet.”**: use a web browser to sign in. If single sign-on is linked to the account, you can use that in the app.
- **A message says that your account is disabled**: see [If your account is disabled](accounts.md#if-your-account-is-disabled).
- **You have no account**: see [Create an account](accounts.md#create-an-account).

For other ways to sign in, see [Sign in](accounts.md#sign-in).

## No message with a code arrives

1. Check the spam folder, and that the address is correct.
2. Wait 60 seconds, then press “Send the code again”. Each address can request only a few codes an hour.
3. Use only the code in the newest message. It works for 10 minutes.
4. If you have a password, press “Use a password”.

To protect privacy, the page says that a code was sent even when no message goes out. Usually, no account has this address and it cannot be registered, or the address was never verified in your account. Use the address of your account, or [contact an administrator](support.md#contact-an-administrator).

## You are asked to sign in again

You may see “Your sign-in has expired. Please sign in again.”, “You were signed out on another device.”, or “Your password was changed. Sign in with the new password.” Sign in again.

If the save state says “Sign in again. The latest changes are not saved.” while you write, sign in again **on the same device**, then return to the page. Do not clear the data of the browser or the app before that.

## “Could not save” or “Offline” appears

Press the save state icon (a cloud, a computer, or a triangle) at the top of the page and read the message.

| The message begins with | What to do |
| --- | --- |
| “Offline.” | Connect to the internet. Unsent changes are kept on the device |
| “Cannot save”, “The version is not saved yet”, or “PetalBook is not responding” | The app tries again by itself. You can also press “Try now” |
| “Could not save” | Press “Try again”. If a reason follows, act on it |
| “The header has a mistake and cannot be read.” | Correct the page header in [“Markdown source”](editor.md#switch-editing-modes), or press “Discard these changes” |
| “This device has no room left” | Keep the page open. See [When your device is full](device-storage.md#when-your-device-is-full) |

Keep the page open until it has saved. For other signs, see [What the signs mean](devices.md#what-the-signs-mean).

## Text is not saved and not kept

“Not saved, and not kept on this device” means that the latest text is only on the open page.

1. **Do not close or reload the page.** Copy what matters first.
2. [Free up room on the device](device-storage.md#when-your-device-is-full), then press the save state icon and choose “Try again” or “Try now”.

If “Text that could not be saved” appears, press “Copy” and paste the text back into its page. **The text is lost when you close or reload the browser tab, or quit the app.**

“Text kept on this device” is a different case: the page or space no longer exists, you can no longer edit it, or the app cannot read its format. Copy what you need. **After you press “Discard”, the text cannot be recovered.**

## “There is a conflict” appears

“There is a conflict. Your changes are not saved.” means that the page was changed elsewhere at the same time, and the changes could not be merged automatically. Press the save state icon, then “Resolve”.

**The draft you do not choose is deleted and cannot be recovered.** Before you choose, read [Resolve an editing conflict](editor.md#resolve-an-editing-conflict).

## A page cannot be found

- **“This page was not found. It may have been deleted.”**: see [Delete pages and folders](organize.md#delete-pages-and-folders).
- **“Unsaved text from this page is still on this device”**: press “Restore as a new page” to get the text back.
- **“This space does not exist, or you are not a member of it.”**: check that you are signed in to the right account, then ask an owner of the space. If you had the space by a link, the link may have ended or been replaced, or your access was removed.
- **It is not in a list or in search**: see [the search checks](search.md#you-cannot-find-a-page).

## A button is missing

- The top of the page says “Read only” (only a lock icon in a narrow window): you can only view. Ask an owner of the space, or the person who shared the page with you, to change your access.
- On a phone or in a narrow window: open “More actions” (⋯) at the top right of the page.
- The space is over a usage limit: see [A space cannot be edited](spaces.md#a-space-cannot-be-edited).
- Some features are only in the apps or only on the web, and some are turned off by an administrator. See [A setting is missing or locked](settings.md#a-setting-is-missing-or-locked).

## A space cannot be edited or synced

If a space is read-only, disabled, or archived, see [A space cannot be edited](spaces.md#a-space-cannot-be-edited). If the notice asks for a repository, see [When a repository of your own is required](git-sync.md#when-a-repository-of-your-own-is-required).

“Unreachable”, “Paused”, or “Problem” beside the name of a space means that syncing with an outside Git repository (a place that keeps files and their history) has a problem. The name is at the top of the sidebar on a computer, and under “Me” on a phone. Tell an owner of the space. An owner presses the sign to open the sync settings.

## A file does not upload

The message gives the reason. Common ones are that the file is over the limit for one file (10 MB by default), the space is full or read-only, or there is no connection. See [A file cannot be uploaded](attachments.md#a-file-cannot-be-uploaded).

## The app needs an update

- “PetalBook was updated. Load it again.”: press “Load again”.
- Changes were not sent, and the message ends with “this version of the app is too old. Update the app.”: update the app. Unsent changes are still on the device. **Do not delete the app**, or they are lost.
- A computer app says “A new version is ready”: press “Restart to update” at the bottom of the sidebar. In a narrow window, it is under “Me”.
- “Made by a newer version, so it can only be viewed here.”: a newer version of PetalBook created the page. You can read it, and edit it after you update the app.

Related pages: [Get help and send feedback](support.md), [Use PetalBook without a connection](devices.md), [Your account](accounts.md).
