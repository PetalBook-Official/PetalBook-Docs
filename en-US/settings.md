---
title: Settings
---

[简体中文](../zh-CN/settings.md)

Settings have three parts: “Account” concerns only you; “Space” belongs to the current space, and changes there apply to its members; “PetalBook” is about the app itself and the space it takes on your device.

This page shows where to find a setting and where it applies.

## Open settings

- **On a computer**: press your picture and name at the bottom of the sidebar, then choose “Settings” (“Settings…” on a Mac). Press the close button at the top right, or Esc, to close.
- **On a phone**: press “Me” in the bottom bar, choose “Settings”, then choose a section from the list. “Profile” is at the top of the list, shown as your picture and name.

To open the settings of the current space directly:

- **On a computer**: press the name of the space at the top of the sidebar, then “Settings” (“Settings…” on a Mac) under the name of the current space.
- **On a phone**: press “Me” in the bottom bar, press “⋯” beside the current space, and choose “Space settings”. You can also press the name of the space at the top of “Home”, then “Settings” in the menu.

The “Space” group in settings shows the name of the space. To change another space, [switch to it](spaces.md#switch-spaces) first.

## Account

| Section | What it holds |
| --- | --- |
| “Profile” | Name, username, email, picture, your groups, a copy of your account data, and account deletion. See [Accounts](accounts.md#change-your-profile) |
| “Security” | Sign-in methods, and “Signed-in devices”, where you can see your other devices and sign them out. See [Manage how you sign in](accounts.md#manage-how-you-sign-in) |
| “Blocked people” | Block or unblock other people |
| “API tokens” | Tokens and apps that let other programs use your account |
| “Connected accounts” | Accounts on code platforms such as GitHub |
| “Organizations” | The organizations you belong to. See [Spaces and organizations](spaces.md#spaces-and-organizations) |
| “Groups” | Members of the groups you administer. See [Your groups](sharing.md#see-and-manage-your-groups) |

## Appearance, language, and editor

These settings are under “Preferences” and are saved automatically.

| Setting | What it does | Applies to |
| --- | --- | --- |
| “Light or dark” | “Light”, “Dark”, or “Match system” | This device |
| “Color theme” | Changes the set of colors | This device |
| “Interface language” | The page reloads after you switch | This device; also saved to your account for devices where you have not chosen a language |
| “Upload original pictures” | Inserts pictures without compressing them. See [Upload original images](attachments.md#upload-original-images) | This device |
| “A click on a page in a list opens” | The full page or a side peek. On a phone the full page always opens | Your account |
| “Default page width” | “Standard”, “Wide”, or “Full”. A page that sets its own width keeps it. On a phone all three look the same | Your account |
| “Default edit mode” | Opens pages in “Visual”, “Markdown source”, or “Side by side”. “Side by side” needs a wide window. Changing the mode in the editor also changes this | This device |
| “Browser notifications” | See [Turn on browser notifications](notifications.md#turn-on-browser-notifications). Shown only in the web version | This browser |
| “Varied greetings” | When off, the home page shows only a plain greeting | This device |

In a browser, “this device” means the browser you are using.

You can also switch between light and dark elsewhere: on a computer, with the appearance button at the bottom of the sidebar; on a phone, under “Appearance” in “Me”.

## The current space

**Changes here affect every member of the space.** Most of them can be changed only by an [owner](spaces.md#roles-of-members).

| Section | What it holds |
| --- | --- |
| “General” | Space name, icon, inbox folder, “See the problems”, and “Clean up attachments automatically” |
| “Types”, “Templates” | Page types and templates for new pages. View only unless you manage the space |
| “Home” | Where the daily text on the home page comes from. Shown to owners only |
| “Members” | See the members or leave the space; owners add and remove members and change roles |
| “Sync” | Where the space is stored, and its sync with a Git repository. Only owners can see and change this |
| “Publishing” | Publish pages of the space as a public website. Only owners can change this |
| “Import & export” | Import files, export the space, and download what you exported from any space |

**Before you turn on “Clean up attachments automatically”**: the app then checks every day and removes attachments that no page or draft refers to and that have been in the space for a set time, 30 days by default. Owners can restore a removed file for 30 days. After that, the app cannot restore it. See [Clean up unused attachments](attachments.md#clean-up-unused-attachments).

## The app and storage

“About” shows the version and lets you copy version and system details for a fault report. “Storage” has two parts. “This device” is in the app only and deals with the space taken on this device: see [Storage on your device](device-storage.md). “Cloud” is there when you are signed in and shows what you use on the server and your limits: see [Usage and limits](usage.md).

Settings for managing a site or an organization are not here. They are under “Administration”. People with administration rights open it from the account menu on a computer, or from “Me” on a phone.

## A setting is missing or locked

| What you see | Possible reason |
| --- | --- |
| No “Groups” | You do not administer any group |
| No “Connected accounts” | The server has no code platform set up for connecting |
| No “API tokens” | An administrator turned the feature off, and you have no existing tokens or connected apps |
| No “Publishing” | This space does not allow publishing and has nothing published |
| No “Home” under “Space” | You are not an owner of this space |
| Only “General”, “Members”, and “Sync” under “Space” | An administrator disabled this space |
| You cannot import files or export the space | Importing needs permission to edit, and the space must not be read-only. An administrator may have restricted exporting |
| Name, icon, or inbox cannot be changed | You are not an owner. While [the space is read-only](spaces.md#a-space-cannot-be-edited), the name and icon cannot be changed either |
| “Clean up attachments automatically” cannot be changed | You are not an owner, or an organization or site administrator set or restricted it |
| No “Browser notifications” | You are using the computer or phone app |

Related pages: [Accounts](accounts.md), [Spaces](spaces.md), [Storage on your device](device-storage.md).
