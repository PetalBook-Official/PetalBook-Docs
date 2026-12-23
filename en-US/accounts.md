---
title: Your account
---

[简体中文](../zh-CN/accounts.md)

This page explains how to create an account, sign in, reset a password, and manage or delete the account.

The site administrator decides which ways to register and sign in are available, so you may see fewer options than are listed here.

## Create an account

**Register yourself**

1. On the sign-in page, choose “Create an account”.
2. Enter a username, name, email address, and password, accept the terms, and press “Register”.
3. Open the link in the confirmation message. It works for 24 hours, and the account is created only once you open it.

A username has 2 to 32 characters: lowercase letters, digits, and `.`, `_`, or `-`, starting with a letter or digit. A password has at least 8 characters.

If there is no “Create an account”, you cannot register yourself at the moment and need an invitation. Some servers accept only work addresses of certain organizations. The registration page then says so; enter your work address there.

**Use an invitation**

Open the invitation link, enter a username and password, and press “Create account”. An invitation works once and expires after 7 days by default.

- If you already have an account, sign in first, then open the link to join the organization with that account.
- If the invitation is invalid, expired, or already used, ask the person who invited you for a new one.

**Wait for approval**

Some organizations approve new members. After you confirm your address, the page says that your request is waiting, and the decision is sent by email. A request that nobody handles expires after 30 days.

If you registered through the link in a confirmation message, you can press “Withdraw my request” on the “Waiting for approval” page. To return to that page later, open the same link again.

## Sign in

1. Enter your email address or username and press “Continue”.
2. Enter the code from the email or your password, as the page asks.

To use another way, choose it on the page:

- **Password**: “Use a password”
- **Code by email**: “Use a code sent by email”. It appears only if you entered an email address in step 1; if you entered a username, press “Change” and enter your email address
- **Passkey**: “Sign in with a passkey”, then confirm with your fingerprint, face, or device password
- **Another account, or your organization’s single sign-on**: choose its button. Single sign-on means signing in with your company or school account

If you do not see the way you want, open “More ways to sign in” or “More ways”.

After several wrong attempts, you have to wait before trying again.

By default you need to sign in again after 30 days without use, or 90 days after signing in.

## Forgot your password

1. On the sign-in page, enter your email address or username and press “Continue”. If you are then asked for a code from an email, choose “Use a password”.
2. On the page that asks for the password, choose “Forgot your password?”.
3. Enter your username or email address and press “Send the message”.
4. Open the link in the message and set a new password. The link works for 1 hour.

This signs you out on every device. Sign in again with the new password.

If no message arrives, the reason may be that:

- no account has that address. To protect privacy, the page does not say so.
- the address of the account was never verified.
- the message was sorted as spam.

If you still cannot sign in, contact the site administrator. Do the same if the page that asks for the password has no “Forgot your password?”: the server then cannot send email.

## Manage how you sign in

To open “Settings” on a computer, press your picture and name at the bottom of the sidebar, then “Settings”. On a phone, press “Me” in the bottom bar, then “Settings”.

“Settings” > “Security” shows your sign-in methods. Set up at least two, so that you can still sign in if one stops working.

- **Change the password**: choose “Change password” in the menu of the “Password” row. Your other devices are signed out; this one is not.
- **Set a password**: if the account has none, choose “Set password” under “Add a sign-in method”. Your other devices are signed out.
- **Add a passkey**: enter a name if you like, press “Add a passkey”, then confirm on your device. A passkey is kept on your device or in your password manager and lets you sign in without typing a password.
- **Link another account**: choose “Link” with its name to sign in with it from then on. You can link one account per provider.
- **Remove**: choose “Remove” in the menu of a linked account, or “Delete” in the menu of a passkey. A password can be changed but not removed. You cannot remove your only way to sign in; add another first.

The app may ask you to verify your identity again before sensitive changes.

“Settings” > “Connected accounts” connects code platforms such as GitHub so that spaces can sync. An account connected only there cannot be used to sign in; to sign in with it, link it under “Security” as well.

**Note**: removing such an account under “Security” also disconnects it from the code platform. Spaces that sync through it stop syncing until it is connected again.

## Sign out on other devices

“Sign out” in the account menu (“Me” on a phone) signs out only the device you are using. To sign out the others, change your password. If you have none yet, setting one has the same effect.

This does not affect other programs that you allowed to use your account. To stop those, revoke the tokens and disconnect the apps in “Settings” > “API tokens”.

## Change your profile

In “Settings” > “Profile”:

- “Edit profile” changes your name, username, email address, and interface language. After changing the username, sign in with the new one.
- After changing the email address, open the link sent to the new address right away to verify it. Until then, the new address cannot receive sign-in codes or reset a password. If you sign in only with codes sent by email, set a password or add a passkey before you change the address, so that you are not locked out.
- Under “Avatar” you can upload a picture or go back to initials.

You can also change the language before signing in, at the bottom of the sign-in page.

## Download your account data

In “Settings” > “Profile”, press “Request a copy…” under “Copy of my account data”. You are notified when the file is ready, and it is kept for 7 days by default. You can request a copy once every 24 hours; if the previous copy is still there, delete it first.

The copy does not include the pages in your spaces. Export those from “Space settings…” > “Import & export” in each space.

## Delete your account

**A deleted account cannot be restored. Export what you want to keep first, and download the files to your own device.** Once you request the deletion you are signed out at once and can no longer download exports kept on the server.

1. Open “Settings” > “Profile” and choose “Delete account…” at the bottom.
2. Check which spaces will be deleted and which will be handed over.
3. Choose “Delete in 7 days” or “Delete now”.
4. Type your username, and verify your identity if asked.

What happens then:

- You are signed out on every device at once. Other programs that you allowed to use your account (API tokens and connected apps) stop working at once too.
- With “Delete in 7 days”, signing in within that time cancels the deletion. Tokens and apps that stopped working are not restored.
- “Delete now” cannot be canceled.
- After the deletion, your personal space, the spaces only you are in, and your account data are permanently gone.
- Pages you wrote in other spaces stay, with their history.
- All your drafts that are not yet saved as a version (including those in shared spaces), your to-dos, and what you put in the drop area are permanently deleted.
- A shared space that only you own goes to the editor who joined earliest.

If “Delete account…” is not available, the page lists the reasons, for example that you are the only administrator of an organization that still has other members. Resolve them first.

## If your account is disabled

You cannot use a disabled account. By default you can still sign in to download your account data. For the reasons and how to appeal, see [Content rules](content-rules.md).
