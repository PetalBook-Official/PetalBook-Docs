# PetalBook 文档

[English](README.md) | 简体中文

PetalBook 的用户文档：如何使用、如何管理组织、如何运行服务器，以及内容规则。

**状态：正在编写。** 头部有 `draft: true` 的页面只有计划的小标题，不会出现在网站上。从[首页](zh-CN/index.md)开始阅读。

- 每个页面是一个 Markdown 文件，每个文件只用一种语言：`en-US/` 存放英文页面，`zh-CN/` 存放简体中文页面，文件名相同，两者同时修改。
- 繁体中文页面在每次构建时由 `zh-CN/` 生成，不手写，见[网站的说明](site/README.zh-CN.md#繁体中文)。只有它的图片保存在 `zh-TW/images/` 中。
- `navigation.json` 列出栏目及其中的页面，网站的侧栏由它生成。
- `site/` 用来构建网站 `https://petalbook.app/docs/`，见[其中的说明](site/README.zh-CN.md)。
- 只写现在能用的功能，用词与界面一致。
- HTTP API 和设计文档与代码放在一起，见 [PetalBook Core](https://github.com/PetalBook-Official/PetalBook-Core/tree/main/docs)。
