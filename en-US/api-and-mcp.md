---
title: API tokens and MCP
---

[简体中文](../zh-CN/api-and-mcp.md)

This page explains how to let a script, another program, or an AI assistant use your notes without giving it your password.

You need an account. A token or a connected app works only in the spaces you choose, and can never do more there than you can at that moment.

Both are managed under “Settings” > “API tokens”. On a phone, press “Me” in the bottom bar, then “Settings”.

## Create an API token

1. Under “API tokens”, press “New token”.
2. Enter a “Name” to recognize the token by (at most 80 characters).
3. Set what the token may do:

| Setting | Choices | Default |
| --- | --- | --- |
| “Access” | “Read only”, or “Read and write” | “Read only” |
| “Spaces it may use” | Tick at least one space, at most 100 | Your personal space |
| “Expires” | 30 days, 90 days, 365 days, or “Never” | 90 days |

4. Press “Create the token”.
5. Press “Copy”, store the token safely, then press “I have saved it”.

**Note**: the token is shown only this once. If you lose it, revoke it and create another. Anyone who has the token can use it.

With “Read only”, a program can look. “Read and write” also lets it create, change, and move pages; through the API it can delete pages too, and the app cannot restore a deleted page.

A token works in the organization in which you create it. You can have 50 tokens in use at a time.

## Use a token with the API

Send the token in the `Authorization` header of each request. This request lists the spaces that the token may use; replace `YOUR_API_TOKEN` and the address with your own:

```bash
curl -H "Authorization: Bearer YOUR_API_TOKEN" https://petalbook.example.com/api/spaces
```

Changes made with a token are saved as versions at once, without becoming drafts first. The requests are described in the [API reference](https://github.com/PetalBook-Official/PetalBook-Core/blob/main/docs/api.md).

## Connect an MCP client

MCP (Model Context Protocol) lets an AI assistant or another compatible program read your pages, and change them if it has read and write access. The part “Connect an MCP client” on the same page shows the “MCP server address”, for example `https://petalbook.example.com/mcp`.

### Sign in and approve

This way is offered when the page shows “Connect by signing in (OAuth)”.

1. Add the MCP server address in your client.
2. The client opens an approval page. Sign in if asked.
3. Check the app’s address and where you will be sent back. The name is given by the app itself.
4. Choose the organization if asked, the spaces, and the access.
5. Press “Allow”.

The app then appears under “Connected apps”. The connection ends if the app does not renew it for 90 days.

### Use a token

1. Create a token as described above.
2. Set the client to send the header `Authorization: Bearer` followed by the token.

The page shows a configuration example. Field names differ between clients, so check the documentation of yours.

Through MCP, a client can list and search pages and read their text, earlier versions, and backlinks. With write access it can also create, edit, and move pages, change tags, and pin pages. It cannot delete pages. **Renaming or merging a tag changes every page in the space that uses it.**

## Revoke a token or disconnect an app

- **Token**: under “Your tokens”, press “Revoke” and confirm.
- **App**: under “Connected apps”, press “Disconnect” and confirm.

Access stops at once, and this cannot be undone. Changes that were already made stay. Changing your password does not stop tokens or connected apps.

## What tokens and apps cannot do

- Manage members, sharing, or space settings.
- Read or write your drafts.
- Use your to-dos, or administer a site or an organization.
- Reach a space that you did not choose, or that you can no longer open.

If your role in a space changes, what the token or app can do changes with it.

## You cannot create a token or connect an app

| What you see | What to do |
| --- | --- |
| A message that new tokens or MCP are turned off | An administrator turned the feature off. Ask them |
| Only “Read only” can be chosen | Your role can only read |
| “You are not in any space yet.” | Join or create a space first |
| The limit of 50 tokens is reached | Revoke a token you no longer use |
| “Needs to be created again” | Sign in through your organization’s single sign-on, then create a new one |

Related pages: [Settings](settings.md), [Roles and permissions](permissions.md), [Your account](accounts.md).
