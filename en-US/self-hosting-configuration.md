---
title: Configure a server
---

[简体中文](../zh-CN/self-hosting-configuration.md)

This page explains the startup options of a server: addresses, reverse proxy, container, database, and size limits.

It is for the person who runs the server. Most options apply to accounts mode (`--data`). Everything else is set in the app; see [Manage the site](admin-site.md).

## Set startup options

Run `petalbook serve --help` to list the options. Each can also be set with an environment variable: `PETALBOOK_` followed by the option name in capitals, with `_` for `-`. For example, `--public-url` is `PETALBOOK_PUBLIC_URL`.

The server's secret key is kept in `secret.key` in the data directory. You can give it in `PETALBOOK_SECRET_KEY` instead, as 64 hexadecimal digits or 32 bytes in base64. Keep the key safe and do not change it.

## Set the listen address and public address

| Option | Meaning | Default |
| --- | --- | --- |
| `--listen` | Address the server listens on | `127.0.0.1:8080` |
| `--public-url` | Address people use: scheme, host, and port only | None |

Set `--public-url` for any server that others use. It decides the links in mail and whether cookies are sent only over HTTPS, and is needed for sign-in providers.

## Run behind a reverse proxy

1. Keep the server on `127.0.0.1` or a private network.
2. Let the proxy serve HTTPS and set `--public-url` to that address.
3. Have the proxy pass on the original `Host` header and set `X-Forwarded-For`.
4. Give the proxy's address with `--trusted-proxy` (an address or a CIDR range). For a proxy on the same machine, this is usually `--trusted-proxy 127.0.0.1`. For several, repeat the option or separate them with commas.
5. Allow request bodies at least as large as your import limit.

**Behind a proxy, `--trusted-proxy` is required.** Without it, the server takes every request as coming from the proxy's address. Everyone then shares one set of sign-in limits, and a few wrong passwords can keep others from signing in for a while. Give only the addresses of your own proxies: the client address that a listed address reports is believed.

To check it, sign in once from another network, then open “Administration” > “Audit log” and look at the “IP” of that sign-in (for IPv6, only the /64 prefix is shown). If it is the proxy's address (such as `127.0.0.1` or an address of the container network) and not your public address, the option is missing, its address is wrong, or the proxy does not set `X-Forwarded-For`.

## Run in a container

1. Run `docker build -t petalbook .` in the source directory.
2. Start it:

```bash
docker run -d --name petalbook -p 8080:8080 -v petalbook-data:/data \
  -e PETALBOOK_PUBLIC_URL=https://notes.example.com petalbook
```

Data is kept in the volume `/data`, and the program runs as a non-root user. To run another command, put it after the image name, for example `docker run --rm -v petalbook-data:/data petalbook user list --data /data`. Find the set-up link with `docker logs petalbook`. Do not run two containers on the same volume.

## Use PostgreSQL

The database is SQLite by default. Spaces stay in the data directory with either.

1. Create a database. For PostgreSQL 17 and later:

```sql
CREATE DATABASE petalbook OWNER petalbook TEMPLATE template0 ENCODING 'UTF8' LOCALE_PROVIDER builtin BUILTIN_LOCALE 'C.UTF-8';
```

For 16 and earlier:

```sql
CREATE DATABASE petalbook OWNER petalbook TEMPLATE template0 ENCODING 'UTF8' LC_COLLATE 'C' LC_CTYPE 'C.UTF-8';
```

2. Start the server with `--database` or `PETALBOOK_DATABASE`, for example `postgres://petalbook:change-me@db.example.com/petalbook`.

Prefer the environment variable, so that the password does not appear in the list of processes.

## Where attachments are kept

Attachments of spaces without a Git repository of their own are files in `attachments/` in the data directory. Include this folder when you plan disk space. If you put it on a separate disk, make sure that the disk is mounted before the server starts: while the folder is missing or empty, these attachments cannot be read, added, or removed. Text is not affected. The folder belongs to one database.

To keep attachments in an S3-compatible bucket instead, see [Keep attachments in a bucket](admin-storage.md#keep-attachments-in-a-bucket). Which types of files people can add is a [setting in the app](admin-storage.md#choose-which-files-can-be-attached).

## Change the upload and import limits

| Option | Meaning | Default | Highest |
| --- | --- | --- | --- |
| `--max-upload` | Largest file, in bytes | 10 MiB | 256 MiB |
| `--max-import` | Largest Markdown file or zip to import, in bytes | 100 MiB | 512 MiB |

In accounts mode, `--max-upload` is only the default: administrators can change the file size limit in the app.

## Use separate addresses for public pages and organizations

- `--publish-url` serves public pages only on another host, for example `https://pages.example.com`. It needs `--public-url`, and the app's cookies never go with a public page.
- `--tenant-host-base` serves each organization also at its own name under a host, for example `{short name}.notes.example.com`. It needs `--public-url`, and a wildcard DNS record and certificate that you provide. The public address must not be under it.

A proxy that obtains certificates when needed can ask `/api/tls/allowed?domain=` whether the server serves a name.

Related pages: [Install a server](self-hosting.md), [Back up and check a server](self-hosting-maintenance.md), [Manage the site](admin-site.md).
