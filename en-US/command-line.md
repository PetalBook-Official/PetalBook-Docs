---
title: Command line
---

[简体中文](../zh-CN/command-line.md)

This page is for people who run a PetalBook server. It lists the commands of the `petalbook` program that are used most.

The program is built from the source code; see [how to run it](https://github.com/PetalBook-Official/PetalBook-Server#run). Run the commands on the machine that holds the data. In the examples, `./petalbook` is the program and `~/petalbook-data` is the data directory.

Every option can also be set with an environment variable: `PETALBOOK_` followed by the option name in capitals, with `-` written as `_`. Add `--help` to any command to see all its options. If the server uses PostgreSQL, give these commands the same `PETALBOOK_DATABASE` value as the server.

With a container image (built with `docker build -t petalbook .`), put the subcommand after the image name, for example:

```bash
docker run --rm -v petalbook-data:/data petalbook user list --data /data
```

## Start the server

| Mode | Command | Who it is for |
| --- | --- | --- |
| Accounts | `./petalbook serve --data ~/petalbook-data` | Several people with their own accounts |
| Single user | `./petalbook serve --space ~/notes` | One person on this machine, without signing in |

The server listens on `127.0.0.1:8080` unless you set `--listen`. When others reach it through another address, set it with `--public-url https://petalbook.example.com`. On the first start in accounts mode, the log gives a link for creating the administrator. Stop the server with Ctrl+C.

## Add users and reset passwords

These commands work on a data directory in accounts mode.

| Task | Command |
| --- | --- |
| Add a user | `./petalbook user add --data ~/petalbook-data --username alex --name "Alex"` |
| Reset a password | `./petalbook user passwd --data ~/petalbook-data --user alex` |
| List users | `./petalbook user list --data ~/petalbook-data` |

`user add` needs `--name` or `--username`. It also takes `--email`, `--admin` (make an administrator), and `--lang` (`en-US` or `zh-CN`). The password is asked for twice without being shown; it can also be piped in. Resetting a password signs the person out everywhere. A running server notices these changes within a few minutes.

## Reset sign-in settings when nobody can sign in

```bash
./petalbook security reset --data ~/petalbook-data
```

It allows both password and provider sign-in, turns off the account lockout and every CAPTCHA, and removes the passkey requirement of roles. People, sign-in providers, and requirements set for one person are not changed. The reset is recorded in the audit log, and a running server applies it within a minute.

**Note**: after you can sign in again, review these settings in the administration and turn the protections back on.

## Manage API tokens

In accounts mode, people [create their tokens in the app](api-and-mcp.md). In single-user mode, create one here after the server has started at least once:

```bash
./petalbook token create --space ~/notes --name my-script
```

The token is printed once. `--access` is `read` (default) or `write`. `--expires` is from `1d` to `365d` (default `90d`), or `never`.

| Task | Single user | Accounts |
| --- | --- | --- |
| List | `./petalbook token list --space ~/notes` | `./petalbook token list --data ~/petalbook-data --user alex` |
| Revoke | `./petalbook token revoke --space ~/notes ID` | `./petalbook token revoke --data ~/petalbook-data --user alex ID` |

`ID` is the id shown by `token list`, or the token’s 12-character prefix. Add `--all` to `list` to include expired and revoked tokens. A revoked token stops working within 30 seconds.

## Recover drafts that could not be written to a page

A draft that the server cannot write to its page, for example because the file was removed outside the server, is kept and set aside. These commands work while the server runs.

1. List the drafts:

   ```bash
   ./petalbook draft list --data ~/petalbook-data
   ```

2. Save the text of one, using the space and page from the list:

   ```bash
   ./petalbook draft export SPACE PAGE --data ~/petalbook-data > recovered.md
   ```

Add `--user NAME` to choose one person’s draft. In single-user mode, use `--space ~/notes` instead of `--data`.

## Check the version

- `./petalbook --version` prints the version.
- `./petalbook version -v` also shows the version of the web app and related details.

Related pages: [Third-party apps and tokens](api-and-mcp.md), [Your account](accounts.md), [Sync with a Git repository](git-sync.md).
