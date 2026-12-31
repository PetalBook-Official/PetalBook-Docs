---
title: 配置服务器
---

[English](../en-US/self-hosting-configuration.md)

本页介绍服务器的启动参数：地址、反向代理、容器、数据库和大小限制。

本页面向运行服务器的人。多数参数只适用于账号模式（`--data`）。其他设置在应用中进行，见[管理站点](admin-site.md)。

## 设置启动参数

运行 `petalbook serve --help` 查看全部参数。每个参数也可以用环境变量设置：`PETALBOOK_` 加上大写的参数名，`-` 改为 `_`。例如 `--public-url` 对应 `PETALBOOK_PUBLIC_URL`。

服务器密钥默认保存在数据目录的 `secret.key` 中，也可以用 `PETALBOOK_SECRET_KEY` 指定，格式为 64 位十六进制数字或 base64 编码的 32 字节。请妥善保管，不要更换。

## 设置监听地址和公开地址

| 参数 | 含义 | 默认值 |
| --- | --- | --- |
| `--listen` | 服务器监听的地址 | `127.0.0.1:8080` |
| `--public-url` | 用户访问的地址，只含协议、主机和端口 | 无 |

供他人使用的服务器都应设置 `--public-url`。它决定邮件中的链接，以及 Cookie 是否仅通过 HTTPS 发送；使用登录提供方也需要它。

## 在反向代理后运行

1. 让服务器只监听 `127.0.0.1` 或内网。
2. 由代理提供 HTTPS，并把 `--public-url` 设为该地址。
3. 让代理保留原始的 `Host` 请求头，并设置 `X-Forwarded-For`。
4. 用 `--trusted-proxy` 指定代理的地址（单个地址或 CIDR 网段）。代理在同一台机器上时，通常是 `--trusted-proxy 127.0.0.1`。有多个时，重复该参数或用逗号分隔。
5. 代理允许的请求体大小不能小于导入上限。

**前面有代理时必须设置 `--trusted-proxy`。**否则服务器会把所有人的请求都当作来自代理的地址，所有人共用同一份登录次数限制，少数人输错密码就可能使其他人暂时无法登录。只填写你自己的代理的地址：列入的地址所报告的客户端地址会被采信。

要检查是否已正确设置，从另一个网络登录一次，再打开「管理后台」 > 「审计日志」，查看这次登录的「IP」（IPv6 只显示 /64 前缀）。如果显示的是代理的地址（例如 `127.0.0.1` 或容器网络的地址），而不是你的公网地址，说明缺少该参数、地址不对，或代理没有设置 `X-Forwarded-For`。

## 在容器中运行

1. 在源代码目录中运行 `docker build -t petalbook .`。
2. 启动：

```bash
docker run -d --name petalbook -p 8080:8080 -v petalbook-data:/data \
  -e PETALBOOK_PUBLIC_URL=https://notes.example.com petalbook
```

数据保存在 `/data` 卷中，程序以非 root 用户运行。要执行其他命令，写在镜像名之后，例如 `docker run --rm -v petalbook-data:/data petalbook user list --data /data`。用 `docker logs petalbook` 查看设置链接。不要让两个容器使用同一个卷。

## 使用 PostgreSQL

默认数据库是 SQLite。无论用哪种数据库，空间都保存在数据目录中。

1. 创建数据库。PostgreSQL 17 及以上：

```sql
CREATE DATABASE petalbook OWNER petalbook TEMPLATE template0 ENCODING 'UTF8' LOCALE_PROVIDER builtin BUILTIN_LOCALE 'C.UTF-8';
```

16 及以下：

```sql
CREATE DATABASE petalbook OWNER petalbook TEMPLATE template0 ENCODING 'UTF8' LC_COLLATE 'C' LC_CTYPE 'C.UTF-8';
```

2. 用 `--database` 或 `PETALBOOK_DATABASE` 启动服务器，例如 `postgres://petalbook:change-me@db.example.com/petalbook`。

建议用环境变量，避免密码出现在进程列表中。

## 附件存放在哪里

没有自己 Git 仓库的空间，附件以文件形式保存在数据目录的 `attachments/` 中。规划磁盘空间时请计入这个文件夹。如果把它放在单独的磁盘上，请确保服务器启动前磁盘已经挂载：文件夹缺失或为空时，这些附件无法读取、添加和删除，文字不受影响。该文件夹只对应一个数据库。

要改为存放在兼容 S3 的存储桶中，见[把附件放在存储桶中](admin-storage.md#把附件放在存储桶中)。用户可以添加哪些类型的文件，在[应用中设置](admin-storage.md#限制可以添加的附件类型)。

## 修改上传和导入上限

| 参数 | 含义 | 默认值 | 最大值 |
| --- | --- | --- | --- |
| `--max-upload` | 单个文件的上限（字节） | 10 MiB | 256 MiB |
| `--max-import` | 可导入的 Markdown 文件或 zip 的上限（字节） | 100 MiB | 512 MiB |

账号模式中 `--max-upload` 只是默认值，管理员可以在应用中修改文件大小上限。

## 为公开页面和组织使用单独的地址

- `--publish-url` 让公开页面只在另一个主机上提供，例如 `https://pages.example.com`。需要同时设置 `--public-url`；应用的 Cookie 不会随公开页面发送。
- `--tenant-host-base` 让每个组织还可以通过某个主机下的子域名访问，例如 `{短名}.notes.example.com`。需要 `--public-url`，以及由你提供的通配 DNS 记录和证书。公开地址不能位于它之下。

按需申请证书的代理可以访问 `/api/tls/allowed?domain=`，询问服务器是否提供某个域名的服务。

相关页面：[安装服务器](self-hosting.md)、[备份和检查服务器](self-hosting-maintenance.md)、[管理站点](admin-site.md)。
