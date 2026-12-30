---
title: 备份和检查服务器
---

[English](../en-US/self-hosting-maintenance.md)

本页介绍怎样备份、恢复、更新和检查服务器。

本页面向运行服务器的人。

## 需要备份什么

**账号模式**：使用 `petalbook backup`。备份文件包含数据库、服务器密钥、服务器上各空间的仓库，以及头像、中转站等个人文件。

备份文件不包含：

- 可以重建的内容，例如索引、已发布的页面、缓存和已生成的导出
- 只存在于远端仓库的空间，以及附件仓库和存储桶中的文件
- `ip-places/` 中你自备的 IP 归属地文件，以及 `--interface-dir` 指定的文件夹
- 通过 `PETALBOOK_SECRET_KEY` 指定的密钥；恢复时须设置同样的值
- 尚未提交到仓库的修改（连续输入时最多约 10 分钟；草稿包含在内）

**单用户模式**：停止服务器，复制整个空间文件夹，包括其中隐藏的 `.git` 文件夹。

**注意**：备份文件含有服务器密钥和所有人的内容，并且没有加密。离开本机前请先加密，限制能读取它的人，并在固定期限后删除旧备份。

## 备份使用 SQLite 的服务器

服务器可以保持运行。

1. 运行 `petalbook backup create --data ~/petalbook-data -o ~/backups`（该文件夹须已存在），其中会生成以时间命名的文件。
2. 用 `petalbook backup verify` 加上文件名进行检查。

退出状态 0 表示完整，3 表示已写出但不完整（有空间缺失或损坏），1 表示失败。定时备份应对 3 发出提醒。要边写边加密，可以输出到标准输出：

```bash
petalbook backup create --data ~/petalbook-data -o - | age -r KEY > site.zip.age
```

## 备份使用 PostgreSQL 的服务器

运行同样的命令，并用 `--database` 或 `PETALBOOK_DATABASE` 指定数据库：

```bash
petalbook backup create --data ~/petalbook-data --database postgres://petalbook:change-me@db.example.com/petalbook -o ~/backups
```

备份中已包含数据库，不需要另外导出。如需恢复到几分钟之内的状态，请同时使用 PostgreSQL 自带的连续归档。

## 从备份恢复

1. 运行 `petalbook backup restore site.zip --data ~/petalbook-restored`。该文件夹必须不存在或为空。使用 PostgreSQL 时，加上 `--database` 指定一个空数据库。
2. 在该文件夹上启动服务器，登录并打开几个空间检查。
3. 永久停止原服务器，避免两个服务器同时发布和发信。
4. 运行 `petalbook backup held --data ~/petalbook-restored` 查看积压的事项，再运行 `petalbook backup release --data ~/petalbook-restored` 放行。

恢复命令的退出状态 0 表示完整恢复，3 表示已恢复但有内容缺失或损坏，1 表示没有恢复。使用 PostgreSQL 时，以上每条命令都要带 `--database`。

放行之前，恢复出的服务器不会自行发送排队的邮件和提醒，也不会发布、同步或删除。积压的邮件会丢弃；加上 `--send-mail` 可发送一天以内的邮件。

**注意**：恢复会撤销备份之后的所有操作，包括删除和安全处置。放行前请重新执行这些操作。

## 更新服务器

1. 用当前运行的程序做备份并检查文件。
2. 用 `make release` 构建新版本，或构建新的容器镜像。
3. 停止服务器。
4. 用同样的数据目录和参数启动新版本。

**注意**：如果新版本的数据库结构不同，它会拒绝启动，数据库不会被转换。备份只能由数据库结构相同的版本恢复。在新版本成功启动之前，请保留原来的程序。

## 检查服务器是否在运行

- 请求 `/api/meta`，例如 `curl -f http://127.0.0.1:8080/api/meta`。
- `petalbook version` 显示程序版本。
- 查看服务器日志。账号模式下，管理后台的「系统状态」显示队列和失败的工作，见[管理站点](admin-site.md#查看服务器状态)。

## 检查空间中的问题

1. 打开「空间设置」 > 「常规」。
2. 在「问题」中按「查看问题」。

页面列出缺少或重复 id、头部无法读取、链接失效、附件缺失等问题文件。「补上 id」和「移除这些字段」可以修复两类问题，其余请在页面中修改。

相关页面：[安装服务器](self-hosting.md)、[配置服务器](self-hosting-configuration.md)、[管理存储](admin-storage.md)。
