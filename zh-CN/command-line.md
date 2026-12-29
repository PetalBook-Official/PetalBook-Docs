---
title: 命令行
---

[English](../en-US/command-line.md)

本页面向运行 PetalBook 服务器的人，列出 `petalbook` 程序常用的命令。

程序需要从源代码构建，见[运行方法](https://github.com/PetalBook-Official/PetalBook-Server#run)。命令在存放数据的机器上执行。示例中 `./petalbook` 是程序，`~/petalbook-data` 是数据目录。

每个选项也可以用环境变量设置：`PETALBOOK_` 加大写的选项名，其中 `-` 写作 `_`。任何命令加 `--help` 可以查看全部选项。服务器使用 PostgreSQL 时，执行这些命令要设置与服务器相同的 `PETALBOOK_DATABASE`。

使用容器镜像时（用 `docker build -t petalbook .` 构建），把子命令写在镜像名之后，例如：

```bash
docker run --rm -v petalbook-data:/data petalbook user list --data /data
```

## 启动服务器

| 模式 | 命令 | 适用情况 |
| --- | --- | --- |
| 账号模式 | `./petalbook serve --data ~/petalbook-data` | 多人使用，各有账号 |
| 单人模式 | `./petalbook serve --space ~/notes` | 只在本机一人使用，无需登录 |

服务器默认监听 `127.0.0.1:8080`，可用 `--listen` 更改。他人通过其他地址访问时，用 `--public-url https://petalbook.example.com` 指定该地址。账号模式第一次启动时，日志中会给出创建管理员的链接。按 Ctrl+C 停止服务器。

## 添加用户和重设密码

这些命令用于账号模式的数据目录。

| 操作 | 命令 |
| --- | --- |
| 添加用户 | `./petalbook user add --data ~/petalbook-data --username alex --name "Alex"` |
| 重设密码 | `./petalbook user passwd --data ~/petalbook-data --user alex` |
| 列出用户 | `./petalbook user list --data ~/petalbook-data` |

`user add` 至少要有 `--name` 或 `--username`，还可以加 `--email`、`--admin`（设为管理员）和 `--lang`（`en-US` 或 `zh-CN`）。密码需输入两次且不显示，也可以通过管道传入。重设密码后，该用户在所有设备上退出登录。运行中的服务器会在几分钟内获知这些修改。

## 无法登录时重置登录设置

```bash
./petalbook security reset --data ~/petalbook-data
```

它让密码和登录提供方都可用于登录，关闭账号锁定和所有验证码，取消角色的通行密钥要求。用户、登录提供方和针对个人的要求不变。此操作记入审计日志，运行中的服务器一分钟内生效。

**请注意**：能够登录后，请到管理页检查这些设置，重新开启各项保护。

## 管理 API 令牌

账号模式下，各人[在应用中创建令牌](api-and-mcp.md)。单人模式下，服务器至少启动过一次后，在这里创建：

```bash
./petalbook token create --space ~/notes --name my-script
```

令牌只打印一次。`--access` 为 `read`（默认）或 `write`。`--expires` 为 `1d` 到 `365d`（默认 `90d`），或 `never`。

| 操作 | 单人模式 | 账号模式 |
| --- | --- | --- |
| 列出 | `./petalbook token list --space ~/notes` | `./petalbook token list --data ~/petalbook-data --user alex` |
| 吊销 | `./petalbook token revoke --space ~/notes ID` | `./petalbook token revoke --data ~/petalbook-data --user alex ID` |

`ID` 是 `token list` 显示的编号，也可以用令牌的 12 位前缀。`list` 加 `--all` 会包括已过期和已吊销的令牌。吊销在 30 秒内生效。

## 找回未能写入页面的草稿

服务器无法写入页面的草稿（例如页面文件在服务器之外被删除）会保留并另行存放。这些命令可以在服务器运行时使用。

1. 列出草稿：

   ```bash
   ./petalbook draft list --data ~/petalbook-data
   ```

2. 用列表中的空间和页面，保存其中一份的文字：

   ```bash
   ./petalbook draft export SPACE PAGE --data ~/petalbook-data > recovered.md
   ```

加 `--user NAME` 可以指定某个人的草稿。单人模式下用 `--space ~/notes` 代替 `--data`。

## 查看版本

- `./petalbook --version` 显示版本号。
- `./petalbook version -v` 还显示网页应用的版本等详情。

相关页面：[API 令牌和 MCP](api-and-mcp.md)、[账号](accounts.md)、[与 Git 仓库同步](git-sync.md)。
