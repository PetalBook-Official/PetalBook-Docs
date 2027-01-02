---
title: Manage the site
---

[简体中文](../zh-CN/admin-site.md)

This page explains how site administrators set defaults, mail, and sign-in, manage accounts and organizations, and check the server.

Only site administrators can do this, under “Administration”, in the account menu at the bottom of the sidebar or under “Me” on a phone.

## Set defaults and what organizations can change

Each kind of setting is on the “Settings” tab of the page it belongs to:

| Page | What its “Settings” tab holds |
| --- | --- |
| “Users” | Registration, limits for each person, default language, privacy and administrator access |
| “Organizations” | Whether there can be several, what organizations may configure, limits for each organization |
| “Spaces” | Sharing, publishing, the recycle bin, offline copies |
| “Storage & sync” | Where content is stored, attachments, own repositories, server disk |
| “Exports” | Who may export, how long exports are kept, and the room they take |
| “Sign-in & security” | Ways to sign in, sign-in protection, PetalBook apps, third-party apps and tokens |
| “Mail” | Whether organizations may use their own mail server or the site's, email reminders for to-dos |
| “Daily text” | Sources that spaces may use, whether the site's interfaces may be used, the default text, languages |
| “Links” | Terms of service, privacy policy, how to reach the administrators |
| “Audit log” | What is recorded and how long it is kept |
| “Reports”, “Feedback” | Word filter, time to close reports, whether feedback is accepted |
| “Statistics”, “System status” | Usage counting, limits on requests and jobs |

1. Open the page and choose its “Settings” tab.
2. Change a value (a switch is on the line itself; for other values, open the line). Some settings are in groups; open the group first.
3. For a setting that organizations also have, open the line and, under “Can organizations change it”, choose whether they may change it freely, only make it stricter, choose among listed values, or not change it. Where spaces or people change the setting, this reads “Can spaces change it”, “Can individuals change it”, or “Can spaces and individuals change it”.
4. Press “Save N” (N is the number of changes).

## Set up mail

The server must have a public address (see [Configure a server](self-hosting-configuration.md#set-the-listen-address-and-public-address)).

1. Open “Mail”.
2. Enter the SMTP host, port, encryption, username, password, and sender address.
3. Save, then press “Send a test message”.
4. Turn on “Enable mail” and save.

Until mail is on, email verification, password reset, and open registration cannot send anything. “None” as the encryption is accepted only for a mail relay on the server itself.

## Set up push notifications

Push services carry [notifications](notifications.md) to phones and browsers when PetalBook is closed. Open “Push”. Each service has its own row.

| Row | What to enter |
| --- | --- |
| “Web” | Nothing: the server makes the key itself |
| “Google” | The service account key (the .json file) of the Firebase project that the Android app was built with |
| “Apple (production)”, “Apple (development)” | The key (the .p8 file), “Key ID”, “Team ID”, and “App ID” |

Press “Add” or “Replace” in a row, fill in the form, and press “Save”. You may be asked to verify your identity again. A saved key is encrypted and never shown again. After “Remove”, nothing is pushed to those devices.

“Send test notification” sends one to your own devices and shows what each push service answered. “Announcements not delivered” counts devices that an urgent announcement did not reach within 24 hours, counted since the server started.

The server must be able to reach the push services. What passes through them is described in [What a notice shows](notifications.md#what-a-notice-shows).

## Set up sign-in and security

Open “Sign-in & security”. You may be asked to verify your identity again.

- **Providers**: press “Add a provider” for OpenID Connect, SAML, GitHub, or OAuth 2.0, then “Test sign-in” before enabling it.
- **Third-party apps and tokens**: see the next section.
- **Captcha service**: the kind of captcha. By default it is the built-in image.
- **Settings**: the sign-in page mode, passkeys, which forms ask for a captcha, lockout after failed sign-ins, and limits. By default no form asks for a captcha, and lockout is off.

## Limit third-party apps and tokens

Open “Sign-in & security” > “Third-party apps and tokens”. Permissions and time limits are on the “Settings” tab of the same page, in the group “Third-party apps and tokens”. The settings and the ways to disconnect and revoke are the same as on [an organization's page](admin-organization.md#limit-and-disconnect-third-party-apps-and-tokens), but here they set the values for the whole site, and list every app connection and token on the server, personal ones and those of every organization.

The levels narrow in turn: site, organization, space (a space limits only what apps do through MCP).

- By default, an organization can only be the same as the site or stricter, and a space the same as its organization or stricter. To let organizations decide a permission or a time limit themselves, open that setting under “Sign-in & security” > “Settings” and change “Can organizations change it”. [Plans and organization rules](#set-plans-and-organization-rules) can also set a value for single organizations.
- The app lists of the site and of an organization apply together: an app must not be in the “Not allowed” list of either, and must be in each list that is set to “Only listed”. An organization cannot admit an app that the site refuses.

## Manage accounts and requests to join

“Who may create an account”, under “Users” > “Settings”, is “Invitation only” by default; the other choices are “Open registration” and “Registration closed”.

Under “Users”:

1. Press “Invite a user” for a link, or “Create account” to make the account and give the person a link to set a password.
2. In a person's menu or page, disable or enable the account, set a temporary password, or view their passkeys and sessions.
3. To delete an account, choose “Delete…”, pick who takes over shared spaces where asked, and type the username. It goes to the recycle bin and can be restored under “Deleted” until it is purged.
4. When “New members wait for an administrator” is on, approve or deny under “Requests to join”.

## Create and manage organizations

1. Open “Organizations” > “Settings”, turn on “Allow multiple organizations”, and save. It is off by default.
2. On the “Organizations” tab, press “New organization”, and enter the name and short name. To invite its first administrator, enter their name; the link is shown once and is not mailed.
3. Press the name of an organization to open its page, and rename, disable, or delete it on the “Danger zone” tab.

While an organization is disabled, its people cannot sign in and its spaces cannot be opened; nothing is deleted. Only an empty organization can be deleted.

## Set plans and organization rules

A plan is a set of rules for several organizations.

1. Open “Organizations” > “Plans” and press “New plan”, then add rules.
2. On an organization's “Plan and rules” tab, choose its plan, or edit a rule for that organization only. A rule can have a start and an end date.

A rule set for an organization takes precedence over its plan, and the plan over the site's value. Changing the plan clears the rules set by hand for that organization.

## Move a space to another organization, or merge organizations

- **Move a space**: under “Spaces”, choose “Move to another organization…” in its menu. Read what the move does, choose a new owner if asked, and press “Move”. The space keeps its address. People outside the target lose access, and group grants are dropped. Its general access goes back to members only, and its links stop working.
- **Merge**: on the organization's “Danger zone” tab, press “Merge”, choose the target, and read the list of what moves and what does not. Sign-in providers, domains, hosts, settings, custom roles, and storage targets are not carried over. The merged organization is disabled and goes to the recycle bin.

## Set up links

The “Links” page manages the links in the menus of the app, on the sign-in page, and elsewhere, for the whole site. The help center and the content rules are always in the list. You can add up to 20 more.

1. Open “Links” and press “Add link”, or press a link in the list to edit it.
2. Enter a Chinese or an English name and the address (an https address or an email address; for the content rules, https only), and choose an icon if you like. If you enter a name in one language only, it is used for both.
3. Under “Shown in”, choose one or more places, then press “Add” or “Save”.

| Shown in | Where that is |
| --- | --- |
| Account menu | On a phone, under “Me” |
| Foot of the sidebar | Icons beside the appearance button. On a phone, under “Me” |
| About | The page “About” in “Settings” |
| Sign-in page | Visitors who are not signed in can see it |
| Shared pages | At the foot of a page opened by its link without signing in |

On the sign-in page and shared pages, a link can appear as “Icon and name” or “Icon only”.

- **Order**: drag the handle at the left of a row, or move it from its “⋯” menu. The links appear in the order of the list, and those that do not fit are under “⋯”.
- **Turn off or delete**: choose “Turn off” or “Delete…” in the “⋯” menu of a link you added. Deleting cannot be undone.
- **Help center**: not shown while it has no address.
- **Content rules**: cannot be turned off or deleted. Without an address, the built-in page of content rules is used. The agreement at sign-up always names them.

## View statistics

Open “Statistics”. Days are UTC days.

**“Usage”** shows how many people and devices used the site each day, by platform and app version. Only numbers are kept, nothing about what a person did.

- Under “Overview”, choose “Today”, “Last 7 days”, or “Last 30 days” to see the totals and the list of clients. The chart always shows the last 30 days.
- Under “Version distribution”, choose a platform, a time, and a range of versions to see the share of each version.
- A device is a sign-in. Someone who uses several platforms is counted once in the total.
- The counts are kept for 13 months. To stop counting, turn off “Usage counting” under “Statistics” > “Settings”.

**“Public traffic”** shows how much the server sent for each public site, and how often its pages were opened. Openings are not visitors, and those by search engines count too. What GitHub Pages serves is not counted. Organization administrators can see the public traffic of their organization.

Both lists can be searched and filtered, and downloaded with “Export CSV”.

## Check server status

Open “System status”.

- **Status**: what needs a look (such as failing mail or low storage), the queues, the scheduled work with its last and next run, and information about the server. The record of scheduled work starts again when the server restarts.
- **Background jobs**: exports, moves, merges, and other jobs, with their state and why one did not finish. Jobs that ended are kept for 30 days. After a restart, exports, moves, repository connections, and purges from the recycle bin go on by themselves; an export is tried at most three times. A bulk action is marked as interrupted, and a restore from the recycle bin is undone.

If registration is open or a space is public, the “Status” tab also warns about a missing contact address or terms of service. Both are set under “Links” > “Settings”.

Related pages: [Manage storage](admin-storage.md), [Manage an organization](admin-organization.md), [Install a server](self-hosting.md).
