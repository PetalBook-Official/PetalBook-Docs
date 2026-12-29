---
title: 安装服务器
---

[English](../en-US/self-hosting.md)

本页介绍怎样构建 PetalBook、启动服务器并创建第一个管理员。

本页面向运行服务器的人。命令在 Linux 或 macOS 的终端中执行。服务器需要 Git，通过 SSH 访问仓库时还需要 SSH。

## 选择运行方式

| 方式 | 启动参数 | 适用于 |
| --- | --- | --- |
| 单用户 | `--space` | 一个人在一台电脑上使用，不需要登录 |
| 账号 | `--data` | 多人使用，各有自己的账号 |

[容器](self-hosting-configuration.md#在容器中运行)默认以账号模式运行。

## 构建程序

需要 Go 和 Node.js，第一次构建时需要联网。

1. 在服务器源代码目录中打开终端。
2. 运行 `make release`，得到包含网页应用的程序 `petalbook`。

`make build` 构建的服务器不含网页应用。

## 以单用户模式启动

1. 运行 `./petalbook serve --space ~/notes`。文件夹不存在时会自动创建。
2. 打开 `http://127.0.0.1:8080`。

服务器只在本机监听，使用这台电脑的人都能打开它。不要把它开放到网络上。

## 以账号模式启动并创建管理员

1. 运行 `./petalbook serve --data ~/petalbook-data --public-url https://notes.example.com`。
2. 在日志中找到设置链接。只要还没有任何账号，就会打印它。
3. 打开链接，创建管理员。

公开地址需要能访问到服务器，通常通过[反向代理](self-hosting-configuration.md#在反向代理后运行)。

只在自己的电脑上使用时可以省略 `--public-url`。以后如果没有人能登录，可以用带 `--data` 的 `petalbook user add` 或 `petalbook user passwd` 添加账号或设置密码。

## 在电脑上使用多个空间

单用户服务器只有一个空间。需要多个时，任选其一：

- 每个文件夹运行一个服务器，各用不同端口，例如 `./petalbook serve --space ~/work --listen 127.0.0.1:8081`；
- 在自己的电脑上使用账号模式，在应用中创建空间。见[空间](spaces.md)。

## 停止和重新启动服务器

1. 按 Ctrl+C，或向进程发送 SIGTERM。服务器会处理完请求，并把文件提交到仓库。
2. 用同样的参数再次启动。

一个数据目录同时只能由一个服务器使用。第二个进程最多等待 60 秒（`--lock-wait`），然后退出。

## 单用户模式没有的功能

- 登录和账号
- 成员、共享、组和组织
- 管理后台
- 把空间连接到远端仓库
- `petalbook backup` 命令；改为[备份文件夹](self-hosting-maintenance.md#需要备份什么)

相关页面：[配置服务器](self-hosting-configuration.md)、[备份和检查服务器](self-hosting-maintenance.md)、[管理站点](admin-site.md)。
