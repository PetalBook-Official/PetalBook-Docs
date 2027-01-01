---
title: Third-party apps and tokens
---

[简体中文](../zh-CN/api-and-mcp.md)

This page explains how to let third-party apps, scripts, and other programs use your notes without giving them your password, and how to see, narrow, and end that access.

You need an account. An app or a token works only in the spaces you choose, and can never do more there than you can at that moment. Both are managed under “Settings” > “Third-party apps and tokens”. On a phone, press “Me” in the bottom bar, then “Settings”.

## Connect an app

An app reads your pages through MCP (the Model Context Protocol, a common protocol), and changes them when it has write access. The “Connect an MCP client” section of the same page shows the “MCP server address”, for example `https://petalbook.example.com/mcp`. If there is no such section, the server does not offer MCP, or third-party apps are turned off.

### By signing in

This works when the page shows “Connect by signing in (OAuth)”.

1. Add the MCP server address in the app.
2. The app opens an approval page. Sign in if you are asked to.
3. Check the app's address and where you go back to after you decide. The name is what the app says about itself.
4. Choose an organization if you are asked to, then the “Access” (“Read only” by default) and the spaces (only your personal space is ticked by default).
5. Press “Allow”.

### With a token

1. Create a token, as described below.
2. Set the app to send the `Authorization: Bearer` header followed by the token.

The page shows a configuration example. Field names differ between apps, so check the documentation of yours.

Through MCP, an app can list and search pages, and read their text, earlier versions, and backlinks. With write access it can also create, edit, and move pages, change tags, and pin pages; it cannot delete pages. **Renaming or merging a tag changes every page in the space that uses it.**

## See and disconnect connected apps

“Connected apps” lists the apps you have authorized. Each one shows what it can do now (“Off”, “Read only”, or “Read and write”, or “Not allowed” if an administrator has blocked it), its spaces, its address, when it was last used, and, if it has a time limit, when it ends.

When it can do less than you allowed, the reason is shown, for example “Third-party apps are turned off here.”, “Only reading is allowed here.”, “Your role does not allow more.”, “You may not export these spaces.”, or “The connection has ended. Connect the app again.”. When a limit is loosened, connections still listed here work again by themselves.

- **Give it less**: choose “Change” in its menu, switch to read only or untick spaces, and press “Save”. Access can only be made smaller; for more, authorize the app again.
- **Disconnect**: choose “Disconnect” in its menu and confirm. With several apps, you can also choose “Disconnect all”. Access stops at once and changes already made stay; to use the app again, authorize it again.

While third-party apps are turned off, your connections are still listed here and can be disconnected. A connection ends if the app has not renewed it for 90 days; an administrator can also limit how long it lasts from the day it was authorized.

## Create an API token

1. Under “API tokens”, press “New token”.
2. Enter a “Name” to recognize the token by (at most 80 characters).
3. Set what the token may do:

| Setting | Choices | Default |
| --- | --- | --- |
| “Access” | “Read only”, or “Read and write” | “Read only” |
| “Spaces it may use” | Tick at least one space | Your personal space |
| “Expires” | 30 days, 90 days, 365 days, or “Never” | 90 days |

4. Press “Create the token”.
5. Press “Copy”, store the token safely, then press “I have saved it”.

**Note**: the token is shown only this once. If you lose it, revoke it and create another. Anyone who has the token can use it.

“Read and write” lets a program create, change, and move pages; through the API it can delete pages too, and the app cannot restore a deleted page. If an administrator limits the access or the lifetime, the page says so when you submit; pick a value that is offered and submit again.

To stop a token, press “Revoke” beside it and confirm. It stops working at once, and this cannot be undone.

A token works only in the organization in which you create it. You can have 50 tokens in use at a time. An expired or revoked token stays listed for 90 days. Changing your password does not end tokens or connected apps; leaving an organization ends those bound to it.

To use the API, send the token in the `Authorization` header of each request. This request lists the spaces that the token may use; replace `YOUR_API_TOKEN` and the address with your own:

```bash
curl -H "Authorization: Bearer YOUR_API_TOKEN" https://petalbook.example.com/api/spaces
```

Changes made with a token are saved as versions at once, without becoming drafts first. The requests are described in the [API reference](https://github.com/PetalBook-Official/PetalBook-Core/blob/main/docs/api.md).

## What apps and tokens cannot do

- They cannot manage members, sharing, or space settings.
- They cannot read or change your drafts.
- They cannot use your to-dos, or do anything an administrator of the site or of an organization does.
- They cannot reach a space that you did not choose, that you can no longer open, or that you [may not export](permissions.md#space-roles). Access returns when you may export it again.

## Limit and remove apps in a space

Those who can manage a space (in a personal space, its owner) do this under “Settings” > “General” > “Third-party apps” of that space.

- Choose “Off”, “Read only”, or “Read and write” to set the most that apps and tokens can do in this space through MCP, within what the organization and the site allow. It does not affect tokens that use the API directly. If the levels above leave no choice, these options are not shown; apps that already reach the space can still be removed.
- Press “View apps” to list the apps that reach the space and who uses them. In a row's menu choose “Remove from this space” or “Remove this app for everybody”, or press “Remove all”.

A removed connection no longer reaches the space (one that had no other space ends), and its owner is notified. To restore it, the app has to be authorized again.

## What organizations and site administrators can see and limit

In the administration, organization administrators open “Third-party apps and tokens” under “Configuration”, and site administrators open “Sign-in & security” > “Third-party apps and tokens”. An organization's administrators see only the connections and tokens bound to their organization. Site administrators see all of them on the server, including those of personal accounts.

| | What they see |
| --- | --- |
| Connected apps | For each app: its address, the names it gives itself, how many people use it, and when it was last used |
| The people using an app | Each person's name and username, what that connection can do now, and when it was last used |
| API tokens | The name of each token, its owner, its access, when it expires, and when it was last used. Not the token itself |

- **Limit**: they can turn third-party apps or tokens off or allow reading only, allow only the apps on a list or block some, and set how long a connection or a token lasts. By default, the site's limit applies to every organization, and an organization's to its spaces. A limit does not delete anything: connections and tokens work again when it is loosened, if they have not ended meanwhile.
- **Disconnect**: they can disconnect one person, everybody using an app, or all connections, block an app, and revoke tokens. Ended connections and revoked tokens cannot be brought back; a blocked app can be allowed again. You are notified in [Activity](notifications.md).

The steps are in [Manage your organization](admin-organization.md#limit-and-disconnect-third-party-apps-and-tokens) and [Manage the site](admin-site.md#limit-third-party-apps-and-tokens). Those who manage a space see, under “View apps”, each app that reaches it, who uses it, what it can do there, and when it was last used, but not the other spaces of the connection.

## When you cannot create a token or connect an app

| What you see | What to do |
| --- | --- |
| Third-party apps or new tokens are turned off, or reading only is allowed | Ask whoever manages the space, or your organization's administrator |
| “The administrator does not allow this app.” | Ask your administrator |
| Only “Read only” can be chosen | Your role may also be the reason: it may only allow reading |
| A space cannot be ticked: “Not available: you may not export this space.” | Ask whoever manages the space |
| “You are not in any space yet.” | Join or create a space first |
| The limit of 50 tokens is reached | Revoke tokens you no longer use |
| “Needs to be created again”, or “Sign in through single sign-on first” | Verify through the organization's single sign-on, then create or connect again |
| The approval request has expired | Start connecting again from the app |

Related pages: [Settings](settings.md), [Roles and permissions](permissions.md), [Your account](accounts.md).
