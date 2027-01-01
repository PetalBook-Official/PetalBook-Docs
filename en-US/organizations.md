---
title: Organizations
---

[简体中文](../zh-CN/organizations.md)

This page explains how to join, switch, create, and leave organizations, and what their administrators can see.

An organization is the shared area of a company, school, or team in PetalBook; your account always remains your own.

On a computer, open “Settings” > “Organizations” from the account menu at the bottom of the sidebar. On a phone, open it from “Me” in the bottom bar.

## Join an organization

**With an invitation**: open the invitation link from an administrator. If you already have an account, sign in and press “Join” followed by the name of the organization. An invitation sent to an email address can be accepted only by an account that has verified that address. For expiry and other details, see [Your account](accounts.md).

**With a work or school address**: if an email address you have verified is on the domain of an organization, it is listed in “Settings” > “Organizations” under “Organizations you can join”:

- Press “Join” to join at once.
- Press “Ask to join” and wait for an administrator. Until then, you can press “Withdraw the request”.
- If it reads “Join by signing in through its single sign-on”, use that sign-in on the sign-in page.

Some organizations add people automatically: you become a member when you verify an address on the domain, or at a later sign-in, and receive a notification. If the organization requires approval, a request is sent first. After you leave or are removed, you are not added automatically again.

## Switch organizations

After you join an organization:

- **On a computer**: press the name of the space at the top of the sidebar, then the current organization (or “Personal”) at the top of the menu. Under “Switch organization”, choose an organization, or “Personal” to return to your own spaces.
- **On a phone**: choose it under “Organizations” in “Me”.

The list of spaces shows only those of the current organization (or “Personal”). A new space belongs to the organization you are in. A lock beside an organization means that it asks for a further verification first.

## Create an organization

By default, the server does not let people create organizations. If “Settings” > “Organizations” has a “Create” button:

1. Press “Create”.
2. Enter the “Name of the organization” and the “Address” (2 to 32 characters: lowercase letters, digits, and hyphens).
3. Press “Create”.

You become the administrator of the organization. Each account can create a limited number, 3 by default; at the limit the button is no longer shown.

## What organization administrators can see

Organization administrators can:

- see your name, username, email address, and role in the list of members
- view the shared spaces of the organization, read only, after giving a reason
- export the shared spaces of the organization, without the text of other people’s drafts that are not saved as a version, but possibly with attachments used in those drafts
- view the app as you, as described in the next section
- [see and end](admin-organization.md#limit-and-disconnect-third-party-apps-and-tokens) your app connections and API tokens bound to the organization

These functions do not show them your personal space. Viewing and exporting are recorded in the audit log, and by default you are not notified. For what each role can do, see [Roles and permissions](permissions.md#organization-roles).

## When an administrator views the app as you

For a limited time of one hour, an administrator can see, read only, what you see in the organization. Your personal space, spaces of other organizations, drafts, account, and personal settings are not shown.

By default you are not told. The site or the organization can require that you are told afterwards, or asked first. When you are asked, a dialog appears, and the notification has the same answers:

- “Agree”: the view starts.
- “Decline”: nothing is opened.
- “Decide later”: the dialog closes, and you answer in the notification.

**If you do not answer within 24 hours, the view starts by itself.**

## Leave an organization

**Note**: when you leave, your memberships in the spaces and groups of the organization, and the API tokens and app authorizations bound to it, end at once. Copies of its spaces saved on a device are removed, unless they hold changes that have not been sent. To come back, accept a new invitation, or join or ask again under “Organizations you can join”.

1. Open “Settings” > “Organizations” and press “Leave” beside the organization.
2. Read what the dialog says will happen. For a space that only you own but that has other members, choose who takes it over.
3. Press “Leave”.

Spaces of the organization that only you are in go to its recycle bin; the dialog states how long they are kept. Your account and your personal space are not affected.

The last administrator of an organization cannot leave. If the single sign-on of the organization is your only way to sign in, first set a password or a passkey under “Settings” > “Security”.

## A sign-in for one organization only

When the single sign-on of an organization signs you in to an existing account, a bar at the top may read “This sign-in is for” that organization “only”. Your personal space, other organizations, and account settings are then closed.

To use the rest of your account, press “Sign in fully”. The app signs you out, and you sign in with your own password or passkey. On a phone, the button shows only an icon.

Related pages: [Roles and permissions](permissions.md), [Spaces](spaces.md), [Your account](accounts.md).
