---
title: Back up and check a server
---

[简体中文](../zh-CN/self-hosting-maintenance.md)

This page explains how to back up, restore, update, and check a server.

It is for the person who runs the server.

## What to back up

**Accounts mode**: use `petalbook backup`. The file holds the database, the server's secret key, the repositories of spaces on the server, the attachments kept on the server's disk (also removed ones that can still be restored), and people's files such as avatars and the drop area.

Not in the file:

- what can be rebuilt, such as indexes, published pages, caches, and finished exports
- spaces that exist only in a remote repository, and the contents of attachment repositories and buckets; if one of these is lost, the backup cannot bring it back
- your own IP location file in `ip-places/`, and the folder given with `--interface-dir`
- a secret key given in `PETALBOOK_SECRET_KEY`; set the same value when you restore
- changes not yet saved to the repository (at most about 10 minutes of continuous typing; drafts are included)

**Single-user mode**: stop the server and copy the whole space folder, including its hidden `.git` folder.

**Note**: a backup holds the server's secret key and everyone's content, and is not encrypted. Encrypt it before it leaves the machine, restrict who can read it, and delete old backups after a fixed time.

## Back up a server that uses SQLite

The server can keep running.

1. Run `petalbook backup create --data ~/petalbook-data -o ~/backups`, where the folder already exists. A file named with the time is made in it.
2. Check it with `petalbook backup verify`, followed by the file.

Exit status 0 means complete, 3 written but incomplete (a space or an attachment is missing or damaged), and 1 failed. A scheduled backup should report 3. To encrypt as you write, send the file to standard output:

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

A backup of an earlier version can be restored: its database is upgraded on the way. A backup of a newer version is refused.

The restore exits with status 0 when everything was restored, 3 when something is missing or damaged, and 1 when nothing was restored. With PostgreSQL, give `--database` to each of these commands.

Until released, the restored server does not send queued mail or reminders, publish, sync, or delete on its own. Waiting mail is dropped; `--send-mail` sends what is less than a day old.

**Note**: a restore undoes everything done after the backup, including deletions and security measures. Do these again before you release the server.

## Check the attachments on the disk

```bash
petalbook attachments check --data ~/petalbook-data
```

It compares the files in `attachments/` with the database: every attachment, including removed ones that can still be restored, has its file with the right size, and every file is one the database knows. Add `--read` to compare the contents too. It changes nothing and can run while the server does. With PostgreSQL, add `--database`. Exit status 0 means nothing is wrong, 3 that something was found, and 1 that it could not check everything.

## Update the server

From the first release on, a new version upgrades the database of an earlier one by itself when it starts.

1. Back up with the program you run now, and verify the file.
2. Build the new version with `make release`, or build a new container image.
3. Stop the server. With PostgreSQL, also stop anything else that uses the database.
4. Start the new version with the same data directory and options. The log says that it is upgrading and where the copy of the database is.

The upgrade happens completely or not at all. If something stops it, the database is as it was.

Before upgrading, the server writes a compressed copy of the database to `before-upgrade/schema-N.db.gz` in the data directory and removes it after 7 days. For PostgreSQL too, the copy is a SQLite file. The upgrade needs free disk room of about twice the size of the database, plus 64 MB; with PostgreSQL, which compresses long texts, count on the uncompressed size, which can be several times larger. If you have a backup of your own and want no copy, start with `--upgrade-copy=false`.

The commands `user`, `token`, `draft`, and `backup` do not upgrade a database. Start the server of the new version first.

## If the server does not start after an update

Read the message in the log. In each case the database has not been upgraded.

| The message says that | What to do |
| --- | --- |
| There is no room for the copy of the database | Free the amount of room the message names, or make a backup of your own and start with `--upgrade-copy=false` |
| Another process is using the database | Stop it, or wait for it, and start again |
| The database could not be upgraded and is as it was | Read the reason, remove its cause, and start again. The version you ran before still works on the database |
| The upgrade could not be finished | Start the server again |
| The database is of a newer version | Start the newer version, or go back to a copy or backup from before the upgrade |
| This version no longer upgrades the database | Upgrade to a version in between first; the release notes say which |
| The database was made by a development build | A release cannot use it. Use the build that made it |

## Go back to the version before

The version before refuses an upgraded database. What the database took in since the upgrade, such as drafts, accounts, and settings, is lost; saved pages are in the repositories of their spaces.

To return to the state before the update completely, [restore](#restore-from-a-backup) the backup you made with the old version, using the old version. To return only the database within 7 days, on a server that uses SQLite:

1. Stop the server.
2. In the data directory, remove `petalbook.db`, `petalbook.db-wal`, and `petalbook.db-shm`.
3. As the user the server runs as, run `gunzip -c before-upgrade/schema-N.db.gz > petalbook.db`, with the name of the copy.
4. Start the version before.

With PostgreSQL, do the same and start without `--database`; to return to PostgreSQL, back that up and restore it into an empty database.

The copy does not include attachment files. Attachments added, moved, or removed since the upgrade may not match the older database. `petalbook attachments check` lists the differences.

In single-user mode, the copy and the database file `state.db` are in the state directory.

## Check that the server is running

- Request `/api/meta`, for example `curl -f http://127.0.0.1:8080/api/meta`.
- `petalbook version` shows the version of the program.
- Read the server's log. In accounts mode, “System status” in the administration shows queues and failed work; see [Manage the site](admin-site.md#check-server-status).

## Check a space for problems

1. Open “Space settings” > “General”.
2. Under “Problems”, press “See the problems”.

The page lists files with missing or repeated ids, headers that cannot be read, broken links, missing attachments, and more. “Add an id” and “Remove these fields” fix two kinds; correct the others in the page.

Related pages: [Install a server](self-hosting.md), [Configure a server](self-hosting-configuration.md), [Manage storage](admin-storage.md).
