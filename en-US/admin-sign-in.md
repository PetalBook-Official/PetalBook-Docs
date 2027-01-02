---
title: Sign-in, addresses, and mail for an organization
---

[简体中文](../zh-CN/admin-sign-in.md)

This page explains how an organization verifies its email domains, sets up single sign-on and provisioning, and uses its own address, captcha, and mail server.

Organization administrators do this in “Administration”, under “Sign-in & security” and “Settings”; site administrators can do it for any organization. The site decides which of these an organization may use. Changes to sign-in may ask you to verify your identity again.

## Claim and verify an email domain

1. Open “Sign-in & security” > “Single sign-on and domains”, enter the domain under “Claim a domain”, and press “Claim”.
2. Add the “TXT (recommended)” or “CNAME” record shown to the DNS of the domain. The code is shown only once and is valid for 7 days.
3. Press “Check now”.

Only the exact domain counts; claim subdomains one by one. Verified domains are checked daily, and a claim lapses if the record is missing for 7 days. For each domain you can choose whether people join automatically, must be approved, or are not offered to join, and you can prevent others from creating organizations on it.

## Set up single sign-on

The organization can use providers of its own, with OpenID Connect or SAML. Verify a domain first: a provider can be turned on only then, and only addresses on verified domains are trusted.

1. Under “Sign-in & security” > “Single sign-on and domains”, find “Single sign-on” and press “Add a provider”.
2. Choose the kind, enter an identifier that starts with the organization's short name and a hyphen, and fill in the values from your identity provider.
3. Register the callback address shown with your identity provider.
4. Press “Test sign-in” and check what comes back. Nobody is signed in by a test.
5. Turn on “Enabled”.

## Make emergency accounts

An emergency account lets an administrator back into the organization's settings when single sign-on fails. There can be at most two, each an active administrator who has a password and a passkey.

1. Open “Users” > “All users”.
2. In the member's menu, choose “Make emergency account…” and confirm.

To use it, sign in with the password, press “Use emergency access”, and confirm with the passkey. Access lasts one hour and covers organization administration only, not spaces or pages. Each use is recorded, and the other administrators are told.

## Require single sign-on

Make at least one emergency account first.

1. Open “Sign-in & security” > “Settings”.
2. In “Sign-in protection”, turn on “Single sign-on only” and save.

**Note**: this applies to the organization's administrators too. The last emergency account cannot be removed while the setting is on. Test the provider before you turn it on.

## Provision people and groups with SCIM

SCIM lets your identity provider, such as Microsoft Entra ID or Okta, add and remove people and groups. It is off by default.

1. Open “Sign-in & security” > “Provisioning”, turn on “Add and remove people from the identity provider’s list (SCIM)”, and save.
2. Enter the “SCIM base URL” in your identity provider.
3. Press “Create a token” and give it to the provider. It is shown only once. There can be at most 5 tokens.

Addresses must be on verified domains. A provisioned person's account remains their own.

## Add your organization's own address

1. Open “Settings” > “Hosts”, enter a domain, and press “Add”.
2. Set up its DNS as the page shows: point the domain to the server with a CNAME record, and publish the TXT record.
3. Press “Check now”. Only a verified address works.

The code is shown once and is valid for 7 days. The server operator may also give every organization an address of its own.

## Use your own captcha provider

1. Open “Sign-in & security” > “Captcha” and turn on “Use this provider”.
2. Choose the provider (Cloudflare Turnstile, Google reCAPTCHA v2, or hCaptcha) and enter the site key and secret.
3. Save. To check the keys, press “Test”, solve the check, and press “Check” (at most 10 times an hour).

It is used where only your organization asks for a captcha. Choose the forms under “Forms that ask for a captcha”, in “Sign-in protection” under “Sign-in & security” > “Settings”.

## Use your own mail server

The site must allow this; by default it does not.

1. Open “Settings” > “Mail” and turn on “Use this mail server”.
2. Enter the SMTP host, port (25, 465, 587, or 2525), encryption (STARTTLS or TLS), username, password, and sender address.
3. Save, then press “Send a test message” (at most 10 an hour).

Without a server of its own, the organization uses the site's mail by default; “Use the site’s mail when it has none” turns this off. Messages for verifying addresses and resetting passwords always go through the site's mail.

Related pages: [Manage an organization](admin-organization.md), [Your account](accounts.md), [Manage the site](admin-site.md).
