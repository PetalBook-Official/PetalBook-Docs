---
title: Activity
---

[简体中文](../zh-CN/notifications.md)

Activity shows updates about things that concern you, such as a reminder that is due, someone adding you to a space, or a sync that breaks.

Activity needs an account.

## Open Activity

- **Computer**: press the bell “Activity” at the top right of a page. A red dot shows that something is unread. The panel lists the latest 5. Press “See all activity →” for the full list.
- **Phone**: press “Activity” in the bottom bar. The icon shows how many are unread. The bar is hidden while a page is open, so go back first.

Pressing an update marks it as read and, where there is something to open, opens it. “Mark all as read” handles them all at once, or only one type while you are filtering by that type. On a phone, it is the double check mark to the right of the filters. In the full list you can filter by “Unread” or by type, and press “Show earlier” for more. You cannot delete a single update.

Some updates ask for an answer, which you can give on the update itself:

- an invitation to a space: “Accept” or “Decline”
- a request from an administrator to view the app as you: “Agree” or “Decline”

## What appears in Activity

You usually see only the few types that match your role and the features you use.

**Everyone**

- [reminders](todos.md) of to-dos
- invitations and additions to [spaces](spaces.md), and pages that someone shares with you personally
- problems with pages or attachments in a space you can edit. They stay until the problem is solved
- someone else changing your account, a temporary password, an unverified email address moved to another account, or a linked account to reconnect
- an export or a copy of your account data that is ready or has failed
- a reply to your feedback, a reviewed report, or a decision by an administrator about your content or account
- your usage near or over a limit
- joining an organization, the merge of your organization into another, your space moving to another organization, or losing access to a space because it moved
- announcements of the site
- an administrator viewing the app as you, or asking to (only if the site or organization is set to tell you; by default it is not), or requesting the removal of an [offline copy](devices.md) from a device

**Space owners**

- a sync that breaks or works again, or a space fetched again from its remote repository
- attachments removed by automatic cleanup
- public pages taken down, not shown, or failing to publish
- a space taken over or transferred by an administrator

**Administrators**

- usage of the organization near or over a limit
- requests to join an organization, a lapsed email domain, and the use and state of emergency accounts
- new feedback and reports, and files of public pages that could not be removed from GitHub

## Turn on browser notifications

A browser notification can tell you about a new update. In most browsers it also arrives when no PetalBook tab is open.

1. [Open “Settings”](settings.md#open-settings) > “Notifications”.
2. Under “This device”, press “Turn on” beside “Notifications when closed”.
3. Choose to allow notifications when the browser asks.

The first time you press the bell “Activity” (on a phone, “Activity” in the bottom bar), the browser may also ask. Where the browser allows notifications, they stay on until you turn them off. Each browser needs its own permission.

If the row is called “Browser notifications” and says “On, while open”, notices appear only while a PetalBook tab is open and you are not looking at it; they can take about a minute. This is so for browsers that cannot receive notifications when closed. On an iPhone or iPad, add PetalBook to the Home Screen first and turn notifications on there.

## Notifications on your phone

The Android app can receive notifications while it is closed, if you are signed in, the phone has Google services, and the server is set up for it. From Android 13, the app asks once for permission after you first sign in. You can also turn them on in “Settings” > “Notifications” with “Turn on”. If it says “Off in system settings”, allow notifications for PetalBook in the system settings. If it says that the device cannot receive notifications, to-do reminders that the phone schedules itself still appear.

The apps for iPhone, iPad, and computers show no system notifications.

## Choose what to be notified about

Under “Settings” > “Notifications” > “What to notify about”, turn each group on or off. The choice applies to every device you are signed in on.

| Group | Includes | At first |
| --- | --- | --- |
| “Shares, invitations and mentions” | Invitations, pages shared with you, and mentions | On |
| “To-do reminders” | [Reminders](todos.md) of to-dos | On |
| “Account and security” | Changes to your account, administrators' actions that concern you, and similar events | On |
| “Urgent announcements” | Announcements marked as urgent | On |
| “Other notifications” | Everything else, such as sync, usage limits, and exports | Off |

Turning “To-do reminders” off also stops the reminders that your phones schedule themselves. Problems in pages and attachments are shown only in Activity. These groups decide what reaches a closed app or browser; Activity still shows everything.

## What a notice shows

With “Show details” on, which is the default, a notice says who and what. With it off, it says only the kind, such as “New share or invitation”. A to-do always shows its name and space.

The details are encrypted for your device, so the services that carry notices (run by Apple, Google, and browser makers) cannot read them. They can see that a notice was sent to a device, when, and its kind.

**People near you may see names of spaces and people on your screen.** Whether a locked screen shows the details or only the kind depends on the settings of your device.

## A notification does not arrive

- Check that the group is on under “What to notify about”, and that the device says “On” under “This device”.
- An update that you read within a few seconds is not sent. Beyond 20 notices an hour, you get one general notice; reminders and account notices are not held back.
- A notice is kept for a device that is off for up to 24 hours, a reminder for one hour after its time.
- If a message says that the browser blocked notifications, allow them in the site settings next to the address bar, then turn them on again.
- If the row says “This server only notifies while open”, keep a PetalBook tab open.
- Check that your operating system lets the browser or app show notifications, and whether do not disturb is on.
- If you need a reminder on a device without notifications, use [email reminders](todos.md#how-a-reminder-reaches-you).

## How long updates are kept

Read updates are kept for 30 days, and no update is kept longer than 180 days. Each person has at most 500; beyond that, the oldest are deleted first.

Related pages: [To-dos and reminders](todos.md), [Spaces](spaces.md), [Settings](settings.md).
