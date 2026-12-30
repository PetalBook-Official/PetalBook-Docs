---
title: Back up and check a server
---

[简体中文](../zh-CN/self-hosting-maintenance.md)

This page explains how to back up, restore, update, and check a server.

It is for the person who runs the server.

## What to back up

**Accounts mode**: use `petalbook backup`. The file holds the database, the server's secret key, the repositories of spaces on the server, and people's files such as avatars and the drop area.

Not in the file:

- what can be rebuilt, such as indexes, published pages, caches, and finished exports
- spaces that exist only in a remote repository, and the contents of attachment repositories and buckets
- your own IP location file in `ip-places/`, and the folder given with `--interface-dir`
- a secret key given in `PETALBOOK_SECRET_KEY`; set the same value when you restore
- changes not yet saved to the repository (at most about 10 minutes of continuous typing; drafts are included)

**Single-user mode**: stop the server and copy the whole space folder, including its hidden `.git` folder.

**Note**: a backup holds the server's secret key and everyone's content, and is not encrypted. Encrypt it before it leaves the machine, restrict who can read it, and delete old backups after a fixed time.

## Back up a server that uses SQLite

The server can keep running.

1. Run `petalbook backup create --data ~/petalbook-data -o ~/backups`, where the folder already exists. A file named with the time is made in it.
2. Check it with `petalbook backup verify`, followed by the file.

Exit status 0 means complete, 3 written but incomplete (a space is missing or damaged), and 1 failed. A scheduled backup should report 3. To encrypt as you write, send the file to standard output:

```bash
petalbook backup create --data ~/petalbook-data -o - | age -r KEY > site.zip.age
```

## Back up a server that uses PostgreSQL

Run the same command and name the database with `--database` or `PETALBOOK_DATABASE`:

```bash
petalbook backup create --data ~/petalbook-data --database postgres://petalbook:change-me@db.example.com/petalbook -o ~/backups
```

The backup includes the database; you do not need a separate dump. For recovery to within minutes, also use PostgreSQL's own continuous archiving.

## Restore from a backup

1. Run `petalbook backup restore site.zip --data ~/petalbook-restored`. The folder must not exist or must be empty. To use PostgreSQL, add `--database` with an empty database.
2. Start a server on the folder, sign in, and open some spaces.
3. Stop the old server for good, so that two servers do not publish and send mail.
4. Run `petalbook backup held --data ~/petalbook-restored` to see what is waiting, then `petalbook backup release --data ~/petalbook-restored`.

The restore exits with status 0 when everything was restored, 3 when something is missing or damaged, and 1 when nothing was restored. With PostgreSQL, give `--database` to each of these commands.

Until released, the restored server does not send queued mail or reminders, publish, sync, or delete on its own. Waiting mail is dropped; `--send-mail` sends what is less than a day old.

**Note**: a restore undoes everything done after the backup, including deletions and security measures. Do these again before you release the server.

## Update the server

1. Back up with the program you run now, and verify the file.
2. Build the new version with `make release`, or build a new container image.
3. Stop the server.
4. Start the new version with the same data directory and options.

**Note**: if the new version's database structure differs, it refuses to start and the database is not converted. A backup can be restored only by a version with the same database structure. Keep the previous program until the new one has started.

## Check that the server is running

- Request `/api/meta`, for example `curl -f http://127.0.0.1:8080/api/meta`.
- `petalbook version` shows the version of the program.
- Read the server's log. In accounts mode, “System status” in the administration shows queues and failed work; see [Manage the site](admin-site.md#check-server-status).

## Check a space for problems

1. Open “Space settings” > “General”.
2. Under “Problems”, press “See the problems”.

The page lists files with missing or repeated ids, headers that cannot be read, broken links, missing attachments, and more. “Add an id” and “Remove these fields” fix two kinds; correct the others in the page.

Related pages: [Install a server](self-hosting.md), [Configure a server](self-hosting-configuration.md), [Manage storage](admin-storage.md).
