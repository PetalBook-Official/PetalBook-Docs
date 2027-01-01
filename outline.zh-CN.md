# 用户文档大纲

本文件是写作计划，不是文档的一部分，全部页面写完后删除。它列出文档写给谁、有哪些页面、按什么顺序写，以及发布时的要求。

## 1. 写给谁

| 读者 | 他们要做的事 | 对应部分 |
| --- | --- | --- |
| 刚开始使用的人 | 登录、写第一页、之后找得到 | 开始使用、写作、整理和查找、场景教程 |
| 日常使用的人 | 整理、协作、公开页面、备份、设置 | 整理和查找、协作和公开、日常工具、数据、设置和设备、参考和帮助 |
| 组织管理员 | 管理成员、组、空间和登录，处理举报 | 管理 |
| 自己运行服务器的人 | 安装、配置、备份 | 运行服务器、管理 |
| 任何人，包括未登录的访客 | 查看规则，了解如何举报和申诉，查看条款和隐私政策 | 规则与法律 |

前两类读者不需要了解 Git 和 Markdown。这些词只在用得到的页面出现，并在首次出现时解释。

## 2. 写法

- 每页回答一个问题：先说能做什么，再写步骤，最后写限制和相关页面。一页通常不超过两屏，过长时拆分。
- 标题直接写明要做的事。需要特定角色或设置时，开头写明谁可以操作。
- 看不到某个选项时，说明可能的原因，例如没有权限或管理员已关闭。
- 删除、退出、停用等操作，写明之后各阶段会怎样、能否恢复。
- 同一内容只在一页中详写，其他页面链接过去。
- 英文页面在 `en-US/`，中文页面在 `zh-CN/`，文件名相同，顶部互相链接，两者同时修改。
- 按钮和菜单使用界面上的原文，用词遵守[界面文案](https://github.com/PetalBook-Official/PetalBook-Core/blob/main/docs/design/copy.zh-CN.md)。
- 只写现在能用、已经核对过的功能，不写计划中的功能，也不写「开发中」「即将推出」。
- 可由管理员修改的数值写明是默认值，例如「默认 72 小时」。
- 先只写文字。只有文字说不清楚时才加图片，因为界面改动后每张图片都要重做，而且中英文各一份。图片放在各语言的 `images/` 文件夹中，文件名相同，用示例数据截取。
- 应用内的欢迎页面用来动手练习，本文档用来查阅。两者内容有重叠，但不互相代替。

### 一页的固定结构

| 顺序 | 部分 | 要求 |
| --- | --- | --- |
| 1 | 标题 | 简短，写明要做的事或对象 |
| 2 | 一两句介绍 | 这一页能帮你做什么 |
| 3 | 谁可以操作 | 只在需要特定角色、设置或服务器类型时写 |
| 4 | 各项任务 | 每个小标题是一件事，先写常用的；步骤编号 |
| 5 | 提醒 | 只用于无法恢复或他人会看到的操作，写在操作之前 |
| 6 | 常见问题 | 可选，最多 5 个，用读者自己会问的话。答案属于正文时，写进正文 |
| 7 | 相关页面 | 最多 3 个 |

最后更新日期由网站根据 Git 记录自动显示，不在页面里手写。

角色能做什么，统一写在 `permissions` 的表格里；其他页面只写本页需要的角色，并链接过去。

### 尚未编写的页面

- 框架先建好：每个页面的文件已经存在，头部有 `draft: true`，正文只有小标题。Starlight 不会把这样的页面放到正式网站上。
- 写完并核对后，删除 `draft: true`，页面即会出现。已写好的页面不链接到仍是草稿的页面。
- 小标题是计划，编写时按应用的实际情况修改，两种语言一起改。
- 还不能用的功能不建文件，只记在第 4 节。
- 栏目的名称、顺序和其中的页面记在 `navigation.json`，网站的侧栏由它生成，带 `draft: true` 的页面和因此变空的栏目会自动跳过。

## 3. 页面

两种语言的文件夹中各有一份，不再分子文件夹，因此调整栏目时地址不变。各页的小标题见文件本身。

### 开始使用

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `index` | PetalBook 文档 | 已写 |
| `getting-started` | 写第一页 | 已写 |
| `concepts` | 基本概念 | 已写 |
| `accounts` | 账号 | 已写 |
| `spaces` | 空间 | 已写 |

### 写作

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `editor` | 编辑页面 | 已写 |
| `markdown` | Markdown 写法 | 已写 |
| `attachments` | 图片和附件 | 已写 |
| `links` | 页面链接 | 已写 |
| `types-and-templates` | 页面类型和模板 | 已写 |

### 整理和查找

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `organize` | 整理页面 | 已写 |
| `views` | 视图 | 已写 |
| `search` | 搜索页面 | 已写 |

### 协作

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `sharing` | 共享与成员 | 已写 |
| `organizations` | 组织 | 已写 |
| `public-pages` | 公开页面 | 已写，草稿：公开链接分享排在第一版之后 |

### 日常工具

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `todos` | 待办和提醒 | 已写 |
| `drop-area` | 中转站 | 已写 |
| `notifications` | 通知 | 已写 |

### 数据

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `history` | 历史版本和找回内容 | 已写 |
| `import` | 导入 Markdown | 已写 |
| `export` | 导出和打印 | 已写 |
| `git-sync` | 与 Git 仓库同步 | 待写 |
| `api-and-mcp` | 第三方应用与令牌 | 待写 |

### 设置和设备

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `settings` | 设置 | 已写 |
| `usage` | 用量和上限 | 已写 |
| `devices` | 没有网络时使用 PetalBook | 已写 |
| `without-account` | 不登录账号使用 PetalBook | 已写，草稿：手机应用的正式版打开此功能后发布 |
| `device-storage` | 设备上的存储空间 | 已写 |
| `install` | 下载和安装应用 | 已写，草稿：各平台的应用正式发布后发布 |
| `android-apk` | 在 Android 上安装 APK | 已写，草稿：官网提供 APK 时发布，官网 `site.json` 的 `apkGuide` 同时打开 |

### 场景教程

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `guide-personal-notes` | 整理个人笔记 | 待写 |
| `guide-team-wiki` | 建立团队知识库 | 待写 |
| `guide-public-site` | 把一组页面发布为网站 | 待写 |

### 管理

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `admin-organization` | 管理组织 | 待写 |
| `admin-sign-in` | 组织的登录、访问地址和发信 | 待写 |
| `admin-approvals-and-audit` | 查看他人内容、审批与审计日志 | 待写 |
| `admin-reports` | 处理举报 | 待写 |
| `admin-site` | 管理站点 | 待写 |
| `admin-storage` | 管理存储 | 待写 |
| `admin-own-repositories` | 要求使用自己的仓库 | 待写 |

### 运行服务器

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `self-hosting` | 安装服务器 | 待写 |
| `self-hosting-configuration` | 配置服务器 | 待写 |
| `self-hosting-maintenance` | 备份和检查服务器 | 待写 |
| `command-line` | 命令行 | 待写 |

### 参考和帮助

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `permissions` | 角色与权限 | 已写 |
| `shortcuts` | 键盘快捷键 | 已写 |
| `troubleshooting` | 疑难解答 | 已写 |
| `support` | 获取帮助和发送反馈 | 已写 |

### 规则与法律

| 文件 | 标题 | 状态 |
| --- | --- | --- |
| `content-rules` | 内容规则 | 已写 |
| `copyright` | 版权投诉 | 草稿，尚未生效 |
| `terms` | 服务条款 | 草稿，尚未生效 |
| `privacy` | 隐私政策 | 草稿，尚未生效 |

共 53 页，每页两种语言。安装和更新应用写在 `install` 中。另有两页等桌面应用和手机应用完成后再建：`desktop-app` 和 `mobile-apps`，内容是登录、与浏览器中使用的区别，放在「设置和设备」。在此之前，已写好的页面不提及它们。

## 4. 暂时不写

| 内容 | 原因 | 何时补写 |
| --- | --- | --- |
| 按组织共享、通过链接共享、自有仓库、公告邮件 | 排在第一版之后 | 第一版之后，写入 `sharing`、`git-sync` 和 `notifications` |
| 公开前的内容检查、访客直接举报、下线单个公开页面 | 2026-12-22 查看时尚未开发，编写前再核对 | 写入 `content-rules` 和 `admin-reports` |
| 升级服务器 | 第一个正式版本之前，数据库结构变动后须重新建立数据库 | 发布第一个正式版本时，写入 `self-hosting-maintenance` |
| 更新日志 | 还没有正式版本 | 发布第一个正式版本时，新建 `whats-new`，放在「参考和帮助」 |

## 5. 顺序

每一行是一个草稿 PR，看过之后再写下一行。

| 步骤 | 页面 | 原因 |
| --- | --- | --- |
| 1 | `content-rules` | 已决定最先写，应用内的 `/rules` 之后会链接到它 |
| 2 | `copyright`、`terms`、`privacy` | 上线前必须准备好。参考 GitHub 以 CC0 许可公开的条款改写 |
| 3 | `index`、`getting-started`、`accounts`、`spaces` | 所有新用户都会读 |
| 4 | `editor`、`markdown`、`attachments`、`links` | 使用最多的功能 |
| 5 | `concepts`、`organize`、`search`、`views`、`types-and-templates` | |
| 6 | `history`、`import`、`export` | 关系到内容能否找回 |
| 7 | `todos`、`drop-area`、`notifications` | |
| 8 | `settings`、`usage`、`devices`、`shortcuts` | |
| 9 | `sharing`、`organizations`、`permissions`、`public-pages` | 放在后面，等按组织和通过链接共享完成，以免重写 |
| 10 | `git-sync`、`api-and-mcp` | |
| 11 | `admin-organization`、`admin-sign-in`、`admin-approvals-and-audit`、`admin-reports`、`admin-site`、`admin-storage`、`admin-own-repositories` | |
| 12 | `self-hosting`、`self-hosting-configuration`、`self-hosting-maintenance`、`command-line` | |
| 13 | `troubleshooting`、`support`、三篇场景教程 | 其他页面写完后，才知道哪些问题需要汇总；教程链接到已写好的页面 |
| 14 | `desktop-app`、`mobile-apps` | 等待桌面应用和手机应用完成；写完后，在 `index`、`devices` 和 `troubleshooting` 中补上链接 |

步骤 1 至 3 已完成。2026-12-27 起先写第一版用户最需要的页面：`editor`、`organize`、`search`、`sharing`、`attachments`、`todos`、`notifications`、`settings`、`troubleshooting`，均已完成；其余步骤按原顺序继续。应用全部完成后，再逐页核对一遍。

以下功能正在改变，合并后须修改相应页面：离线编辑打开过的页面、离线打开附件（`devices`、`device-storage`）；存储空间分为此设备和云端，并入「用量」（`device-storage`、`settings`、`devices`）；电脑应用不登录使用（`without-account`）。

### 规则与法律部分的处理方式

`content-rules` 依次写：

1. 适用于哪些内容：私人页面、共享空间、公开页面分别怎样对待，系统会不会自动检查。
2. 不允许的内容：每条先写规则，再用一两句解释，必要时说明什么不算违反，例如新闻、教育、研究和虚构作品。应用内的规则没有写例外。
3. 如何举报，包括没有登录时怎么办。
4. 举报之后：由谁处理、多久答复、举报人和当事人各自会知道什么。
5. 可能采取的措施。
6. 如何申诉。
7. 最后更新日期。

- **内容规则适用于所有服务器。** `/rules` 在每台服务器上内容相同，完整规则也是如此。处理举报的人是读者所在服务器或组织的管理员，不一定是我们。
- **72 小时是默认值。** 管理员可以修改，发送举报后会显示实际的时间。文中写「默认 72 小时」，并说明官方服务器采用这个值。
- **没有申诉表单。** 对处理决定有异议时，使用通知中给出的联系方式；没有设置联系方式时，使用「发送反馈」。文中按此说明。
- **条款和隐私政策只适用于官方服务器。** 自己运行服务器的人需要准备自己的文本，并在管理后台填写链接。公司名称、地址和联系方式留空，并明确标出。

## 6. 发布成网站

已决定：

- 文档单独一个仓库，即本仓库；其中的 Markdown 文件是唯一的来源（2026-12-10）。
- 用 [Starlight](https://starlight.astro.build/zh-cn/) 生成静态网页，自带搜索和语言切换（2026-12-10）。
- 文档和首页放在一起，同在 petalbook.app（2026-12-27，取代 docs.petalbook.app）。英文在 `/docs/en-US/`，中文在 `/docs/zh-CN/`；打开 `/docs/` 会转到读者的语言，认不出时用英文。没有默认为中文的地址。
- 内容规则是文档中的一页（`/docs/content-rules/`，2026-12-29）。隐私政策、服务条款和版权投诉也在 petalbook.app，地址是 `/en-US/terms/` 这样，文档链接过去；这几页的正文仍写在本仓库。产品本身在 web.petalbook.app。
- 用 Cloudflare Workers 的静态资源发布，取代 Cloudflare Pages：费用同为零，Cloudflare 建议新网站使用它，域名和设置都能写在文件里（2026-12-27，负责人已同意）。
- 使用手册、管理、运行服务器和 API 教程写在这里；API 契约和设计文档与代码放在一起。

首页和文档一起上线，不等桌面应用和手机应用完成（2026-12-27）。

网站的工程在 `site/`，其中没有文档页面，构建时从两个语言文件夹读取。它的用法见 [site/README.zh-CN.md](site/README.zh-CN.md)。

写页面时要注意：

- 每个页面的头部必须有 `title`。
- 页面顶部的语言链接供在 GitHub 上阅读时使用，网站有自己的语言菜单，构建时会去掉。

## 7. 参考了哪些文档

2026-12-22 查阅。只借鉴结构和做法，不使用原文。

| 来源 | 采用的做法 |
| --- | --- |
| [Notion](https://www.notion.com/help) | 解释为什么看不到某个选项；写清删除之后的各个阶段；设常见问题部分；按读者要做的事分栏目；查阅资料与场景教程分开 |
| [Outline](https://docs.getoutline.com/s/guide) | 自己运行服务器的内容单独成一部分；开头写明谁能看到 |
| [飞书](https://www.feishu.cn/hc/zh-CN) | 首页按身份分入口（新用户、管理员）；每个栏目附一行说明；开头写明适用范围 |
| 语雀 | 故障页用读者看到的现象作标题，先判断属于哪种情况 |
| [Nuclino](https://help.nuclino.com/)、[Slab](https://help.slab.com/) | 角色和权限用一张表说明；开头写明谁可以使用 |
| [GitBook](https://gitbook.com/docs) | 设参考部分：快捷键、概念；场景教程单独成一部分 |
| [Obsidian](https://obsidian.md/help/) | 页面短，步骤编号；两种语言的页面一一对应 |
| [GitHub Docs](https://docs.github.com/en/contributing/style-guide-and-content-model/about-the-content-model)、[Diátaxis](https://diataxis.fr/) | 标题写明任务；步骤、说明和查阅资料分开写 |
| [GitHub](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)、[Bluesky](https://bsky.social/about/support/community-guidelines)、[WordPress.com](https://wordpress.com/support/user-guidelines/) 的规则 | 每条附简短解释；说明什么不算违反 |
| Discord 的[规则](https://discord.com/guidelines)和[举报说明](https://discord.com/safety/360044103651-reporting-abusive-behavior-to-discord) | 写明可能采取的措施和答复时间 |

不采用的做法：把基础操作、特殊情况和企业设置写在同一长页（Notion）；把规则、后果和申诉分散在多页（GitHub）；为每个小操作单建一页；用视频和装饰图片；让读者看到空的占位页。

飞书和语雀的帮助中心各读了首页和少数几篇，没有通读。

## 8. 已决定（2026-12-22）

1. 按本大纲的页面和顺序编写。
2. 条款和隐私政策只为官方服务器编写。
3. 内容规则写明例外：新闻、教育、研究和虚构作品。涉及未成年人的性内容没有例外。
