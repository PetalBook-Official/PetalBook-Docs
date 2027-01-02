---
title: Settings
---

[简体中文](../zh-CN/settings.md)

Settings have three parts: “Account” concerns only you; “Space settings” belongs to the current space, and changes there apply to its members; “PetalBook” is about the app itself and the storage you use.

This page shows where to find a setting and where it applies.

## Open settings

- **On a computer**: press your picture and name at the bottom of the sidebar, then choose “Settings” (“Settings…” on a Mac). Press the close button at the top right, or Esc, to close.
- **On a phone**: press “Me” in the bottom bar, choose “Settings”, then choose a section from the list. “Profile” is at the top of the list, shown as your picture and name.

“Search settings” above the list finds a setting by its name. “Sign out” is at the bottom of the list, see [Sign out](devices.md#sign-out).

To open the settings of the current space directly:

- **On a computer**: press the name of the space at the top of the sidebar, then “Settings” (“Settings…” on a Mac) under the name of the current space.
- **On a phone**: press “Me” in the bottom bar, press “⋯” beside the current space, and choose “Space settings”. You can also press the name of the space at the top of “Home”, then “Settings” in the menu.

When settings are already open, press the “Space settings” row in the list. The sections of the current space open under it; press it again to fold them away. The row shows the name of the current space. To change another space, [switch to it](spaces.md#switch-spaces) first.

## Account

| Section | What it holds |
| --- | --- |
| “Profile” | Name, username, email, picture, your groups, a copy of your account data, and account deletion. See [Accounts](accounts.md#change-your-profile) |
| “Preferences” | Appearance, language, and editor, see [below](#appearance-language-and-editor) |
| “Notifications” | Notifications on “This device”, “What to notify about”, and “Show details”. See [Activity](notifications.md) |
| “Security” | “Sign-in methods”, [signed-in devices](accounts.md#signed-in-devices), and “Blocked people” (block or unblock) |
| “Third-party apps and tokens” | Tokens and apps that let other programs use your account. See [Third-party apps and tokens](api-and-mcp.md) |
| “Connected accounts” | Accounts on code platforms such as GitHub |
| “Organizations” | The organizations you belong to or can join, see [Spaces and organizations](spaces.md#spaces-and-organizations); also [the groups you administer](sharing.md#see-and-manage-your-groups) |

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
| “Varied greetings” | When off, the home page shows only a plain greeting | This device |

In a browser, “this device” means the browser you are using.

You can also switch between light and dark elsewhere: on a computer, with the appearance button at the bottom of the sidebar; on a phone, under “Appearance” in “Me”.

## The current space

**Changes here affect every member of the space.** Most of them can be changed only by an [owner](spaces.md#roles-of-members). Under “General” each setting is a row with its current value at the right; press a row that can be changed to open it. Where a setting has a “Save” button, it appears only after a change, and goes again when you take the change back.

| Section | What it holds |
| --- | --- |
| “General” | “Space name”, “Icon”, “Inbox”, permissions of “Third-party apps” (owners only), “Problems”, “Clean up attachments automatically”, and the source of the daily text on the home page (“Home”, owners only) |
| “Types”, “Templates” | Page types and templates for new pages. View only unless you manage the space |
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
| No “Groups you administer” under “Organizations” | You do not administer any group |
| No “Connected accounts” | The server has no code platform set up for connecting |
| No “Third-party apps and tokens” | An administrator turned the feature off, and you have no existing tokens or connected apps |
| No “Publishing” | This space does not allow publishing and has nothing published |
| No “Home” part under “General” | You are not an owner of this space |
| Only “General”, “Members”, and “Sync” under “Space settings” | An administrator disabled this space |
| You cannot import files or export the space | Importing needs permission to edit, and the space must not be read-only. An administrator may have restricted exporting |
| Name, icon, or inbox cannot be changed | You are not an owner. While [the space is read-only](spaces.md#a-space-cannot-be-edited), the name and icon cannot be changed either |
| “Clean up attachments automatically” cannot be changed | You are not an owner, or an organization or site administrator set or restricted it |

Related pages: [Accounts](accounts.md), [Spaces](spaces.md), [Storage on your device](device-storage.md).
