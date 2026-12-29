---
title: Manage the site
---

[简体中文](../zh-CN/admin-site.md)

This page explains how site administrators set defaults, mail, and sign-in, manage accounts and organizations, and check the server.

Only site administrators can do this, under “Administration”, in the account menu at the bottom of the sidebar or under “Me” on a phone.

## Set defaults and what lower levels can change

1. Open “Settings” and choose a tab: “Features”, “Limits”, “Access”, “Storage”, “People”, or “Records”.
2. Change a value. Under “Can lower levels change it”, choose whether organizations and people may change it freely, only make it stricter, choose among listed values, or not change it.
3. Press “Save”.

## Set up mail

The server must have a public address (see [Configure a server](self-hosting-configuration.md#set-the-listen-address-and-public-address)).

1. Open “Mail”.
2. Enter the SMTP host, port, encryption, username, password, and sender address.
3. Save, then press “Send a test message”.
4. Turn on “Enable mail” and save.

Until mail is on, email verification, password reset, and open registration cannot send anything. “None” as the encryption is accepted only for a mail relay on the server itself.

## Set up sign-in and security

Open “Sign-in & security”. You may be asked to verify your identity again.

- **Sign-in**: the layout of the sign-in page, passkeys, captcha, lockout, and limits. By default the captcha is the built-in image and is not asked anywhere, and lockout is off.
- **Providers**: press “Add a provider” for OpenID Connect, SAML, GitHub, or OAuth 2.0, then “Test sign-in” before enabling it.
- **Machine access**: allow or refuse API tokens, and see and revoke the tokens on the server.

## Manage accounts and requests to join

“Who may create an account”, under “Settings” > “People”, is “Invitation only” by default; the other choices are “Open registration” and “Registration closed”.

Under “Users”:

1. Press “Invite a user” for a link, or “Create account” to make the account and give the person a link to set a password.
2. In a person's menu or page, disable or enable the account, set a temporary password, or view their passkeys and sessions.
3. To delete an account, choose “Delete…”, pick who takes over shared spaces where asked, and type the username. It goes to the recycle bin and can be restored under “Deleted” until it is purged.
4. When “New members wait for an administrator” is on, approve or deny under “Requests to join”.

## Create and manage organizations

1. Open “Organizations”, turn on “Allow organizations besides the default one”, and save. It is off by default.
2. Press “New organization”, and enter the name and short name. To invite its first administrator, enter their name; the link is shown once and is not mailed.
3. Press “Manage” to rename, disable, or delete an organization on its pages.

While an organization is disabled, its people cannot sign in and its spaces cannot be opened; nothing is deleted. Only an empty organization can be deleted.

## Set plans and organization rules

A plan is a set of rules for several organizations.

1. Open “Organizations” > “Plans” and press “New plan”, then add rules.
2. On an organization's “Plan and rules” tab, choose its plan, or edit a rule for that organization only. A rule can have a start and an end date.

A rule set for an organization takes precedence over its plan, and the plan over the site's value. Changing the plan clears the rules set by hand for that organization.

## Move a space to another organization, or merge organizations

- **Move a space**: under “Spaces”, choose “Move to another organization…” in its menu. Read what the move does, choose a new owner if asked, and press “Move”. The space keeps its address. People outside the target lose access, and group grants are dropped.
- **Merge**: on the organization's “Danger zone” tab, press “Merge”, choose the target, and read the list of what moves and what does not. Sign-in providers, domains, hosts, settings, and custom roles are not carried over. The merged organization is disabled and goes to the recycle bin.

## Check server status

Open “System status”.

- **Status**: what needs a look (such as failing mail or low storage), the queues, the scheduled work with its last and next run, and information about the server. The record of scheduled work starts again when the server restarts.
- **Background jobs**: exports, moves, merges, and other jobs, with their state and why one did not finish. Jobs that ended are kept for 30 days. A job interrupted by a restart does not go on by itself.

If registration is open or a space is public, the “Status” tab also warns about a missing contact address or terms of service.

Related pages: [Manage storage](admin-storage.md), [Manage an organization](admin-organization.md), [Install a server](self-hosting.md).
