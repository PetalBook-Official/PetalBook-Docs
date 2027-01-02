---
title: Your account
---

[简体中文](../zh-CN/accounts.md)

This page explains how to create an account, sign in, reset a password, and manage or delete the account.

The browser and the computer and phone apps use the same account.

The site administrator decides which ways to register and sign in are available, so you may see fewer options than are listed here.

## Create an account

You are not asked for a username. One is made from your name, and you can change it later.

**Register with email and password**

1. On the sign-in page, press “Create an account”.
2. Enter your name, email address, and password (at least 8 characters), accept the terms, and press “Register”.
3. Open the link in the confirmation message. It works for 24 hours, and the account is created only once you open it.

**Register with a code sent by email**

On a server that is open for registration, you can also enter your email address on the sign-in page, press “Continue”, and enter the code from the email. If the address has no account yet, enter your name (optional), accept the terms, and press “Create account”. Such an account has no password; you can set one later.

If there is no “Create an account”, the server is not open for registration at the moment. Ask the site administrator or your organization whether you can be invited. Some servers accept only work addresses of certain organizations; the page then says so.

**Use an invitation**

Open the invitation link, enter a display name (optional) and a password, and press “Create account”. An invitation sent to an email address may first ask you to confirm the address with a code. An invitation works once and expires after 7 days by default.

- If you already have an account, sign in first, then open the link to join the organization with that account.
- If the invitation is invalid, expired, or already used, ask the person who invited you for a new link.

**Wait for approval**

Some organizations approve new members. The page shows “Waiting for approval”, and the decision is sent by email. A request that nobody handles expires after 30 days. To cancel it, press “Withdraw my request”.

## Sign in

1. Enter your email address or username and press “Continue”.
2. Enter your password or the 6-digit code from the email, as the page asks. The code works for 10 minutes; if none arrives, you can press “Send the code again” after 60 seconds.

To use another way:

- **Password**: press “Use a password” on the page that asks for the code.
- **Code by email**: press “Use a code sent by email” on the page that asks for the password. It appears only if you entered an email address in step 1.
- **Passkey**: press “Sign in with a passkey”, then confirm with your fingerprint, face, or device password.
- **Another account, or your organization’s single sign-on** (signing in with your company or school account): press its button. In an app, this step happens in the system browser.

If you do not see the way you want, open “More ways to sign in” or “More ways”. A phone app may not offer passkeys; choose another way then.

After several wrong attempts, you have to wait before trying again. By default, in a browser you need to sign in again after 30 days without use, or 90 days after signing in; in an app, only after 90 days without use.

## Forgot your password

1. On the sign-in page, enter your email address or username and press “Continue”. If you are then asked for a code, press “Use a password”.
2. Press “Forgot your password?”.
3. Enter your username or email address and press “Send the message”.
4. Open the link in the message and set a new password. The link works for 1 hour.

This signs you out on every device. Sign in again with the new password.

If no message arrives, the reason may be that no account has that address (to protect privacy, the page does not say so), that the address of the account was never verified, or that the message was sorted as spam. If you still cannot sign in, or the page has no “Forgot your password?” (the server cannot send email), contact the site administrator.

## Manage how you sign in

To open “Settings” on a computer, press your picture and name at the bottom of the sidebar, then “Settings”. On a phone, press “Me” in the bottom bar, then “Settings”.

“Sign-in methods” in “Settings” > “Security” lists how you can sign in. Keep at least two, so that you can still sign in if one stops working.

- **Add**: press “Add a sign-in method”, then choose “Passkey”, “Password” (if the account has none), or an account to link. You can link one account per provider.
- **Change the password**: press the “Password” row, then “Change password…”.
- **Passkeys**: a passkey is kept on your device or in your password manager. Press its row for “Rename…” and “Delete…”.
- **Unlink**: press the row of a linked account, then “Remove…”. A password can be changed but not removed. You cannot remove your only way to sign in; add another first.

Changing or setting a password signs out your other devices. You may be asked to verify your identity again before sensitive changes.

Where there is “Settings” > “Connected accounts”, it connects code platforms such as GitHub so that spaces can sync. An account connected only there cannot be used to sign in.

**Note**: removing such an account under “Security” also disconnects it from the code platform. Spaces that sync through it stop syncing until it is connected again.

## Signed-in devices

“Signed-in devices” in “Settings” > “Security” lists your sessions that are still valid. The one you are using is marked “This device”; the others show when they were last used. Press a row to see exactly when it signed in and was last used.

- To sign out one device, press its row, then “Sign out”, and confirm.
- To sign out all the others, press “Sign out all other devices”.

If you see a device you do not know, sign it out and change your password.

This does not affect other programs that you allowed to use your account. To stop those, open “Settings” > “Third-party apps and tokens”, press “Revoke” for a token, and “Disconnect” for an app under “Connected apps”. Before you sign out of an app that still has unsent changes, see [Sign out](devices.md#sign-out).

## Change your profile

In “Settings” > “Profile”:

- Press the “Name”, “Username”, “Email”, or “Language” row to open “Edit profile”, where you change them. You can change the username once every 30 days; the first change of a generated username does not count. Afterwards, sign in with the new one.
- A new email address takes effect only after you open the link sent to it; until then the old address is still used. If the server cannot send email, you cannot change the address yourself.
- Where there is an “Email addresses” section, “Add an address” adds more addresses. Press the row of a verified address, then “Make primary”, to choose the one that gets notices.
- Press your picture to upload an image. To go back to initials, use the “Picture options” menu beside it.

You can also change the language before signing in, at the bottom of the sign-in page.

## Download your account data

Press “Request a copy” in the “Copy of my account data” row in “Settings” > “Profile”, then “Request a copy” again in the dialog. You are notified when the file is ready, and it is kept for 7 days by default. You can request a copy once every 24 hours; if the previous copy is still there, delete it first.

The copy does not include the pages in your spaces. Export those from “Import & export” in the settings of each space.

## Delete your account

**A deleted account cannot be restored. Export what you want to keep first, and download the files to your own device.** Once you request the deletion you are signed out and can no longer download exports kept on the server.

1. Open “Settings” > “Profile”, open the “Delete account” row at the bottom, and press the “Delete account” button in it.
2. Check which spaces will be deleted and which will be handed over.
3. Choose “Delete in 7 days” or “Delete now”.
4. Type your username, and verify your identity if asked.

What happens then:

- You are signed out on every device. API tokens and connected apps stop working at once.
- With “Delete in 7 days”, signing in within that time cancels the deletion. Tokens and apps that stopped working are not restored.
- “Delete now” cannot be canceled.
- Your personal space, the spaces only you are in, and your account data are permanently deleted.
- All your drafts that are not yet saved as a version (including those in shared spaces), your to-dos, and what you put in the drop area are permanently deleted.
- Pages you wrote in other spaces stay, with their history, and others can still see them.
- A shared space that only you own goes to the editor who joined earliest. If it has no editor, you cannot delete the account.

If the account cannot be deleted, the page lists the reasons, for example that you are the only administrator of an organization that still has other members. Resolve them first.

## If your account is disabled

You cannot use a disabled account. By default you can still sign in to download your account data. If you think this is a mistake, see [Objecting to a decision](content-rules.md#objecting-to-a-decision).

Related pages: [Write your first page](getting-started.md), [Use PetalBook without a connection](devices.md), [Content rules](content-rules.md).
