---
title: Install a server
---

[简体中文](../zh-CN/self-hosting.md)

This page explains how to build PetalBook, start it, and create the first administrator.

It is for the person who runs the server. The commands are for a terminal on Linux or macOS. The server needs Git, and SSH for repositories reached over SSH.

## Choose how to run it

| Mode | Started with | For |
| --- | --- | --- |
| Single-user | `--space` | One person on one computer, without signing in |
| Accounts | `--data` | Several people, each with their own account |

A [container](self-hosting-configuration.md#run-in-a-container) runs accounts mode by default.

## Build the program

You need Go and Node.js, and a network connection the first time.

1. Open a terminal in the directory of the server's source code.
2. Run `make release`. It builds the program `petalbook` with the web app included.

`make build` builds the server without the web app.

## Start in single-user mode

1. Run `./petalbook serve --space ~/notes`. The folder is created if it does not exist.
2. Open `http://127.0.0.1:8080`.

The server listens only on this computer, and anyone who uses the computer can open it. Do not expose it to a network.

## Start in accounts mode and create the administrator

1. Run `./petalbook serve --data ~/petalbook-data --public-url https://notes.example.com`.
2. Find the set-up link in the log. It is printed while no account exists.
3. Open the link and create the administrator.

The public address must reach the server, usually through a [reverse proxy](self-hosting-configuration.md#run-behind-a-reverse-proxy).

On your own computer you can leave out `--public-url`. If nobody can sign in later, use `petalbook user add` or `petalbook user passwd` with `--data` to add an account or set a password.

## Use several spaces on your computer

A single-user server holds one space. For more, either:

- run one server for each folder, each with its own port, for example `./petalbook serve --space ~/work --listen 127.0.0.1:8081`, or
- use accounts mode on your computer, and create spaces in the app. See [Spaces](spaces.md).

## Stop and restart the server

1. Press Ctrl+C, or send the process SIGTERM. The server finishes requests and saves files to the repositories.
2. Start it again with the same options.

Only one server can use a data directory at a time. A second one waits up to 60 seconds (`--lock-wait`) and then exits.

## What single-user mode leaves out

- signing in and accounts
- members, sharing, groups, and organizations
- the administration pages
- connecting spaces to remote repositories
- the `petalbook backup` commands; [back up the folder](self-hosting-maintenance.md#what-to-back-up) instead

Related pages: [Configure a server](self-hosting-configuration.md), [Back up and check a server](self-hosting-maintenance.md), [Manage the site](admin-site.md).
