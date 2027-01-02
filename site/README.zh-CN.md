# 文档网站

[English](README.md) | 简体中文

用 [Starlight](https://starlight.astro.build/zh-cn/) 构建 `https://petalbook.app/docs/`：英文在 `/docs/en-US/`，简体中文在 `/docs/zh-CN/`，繁体中文在 `/docs/zh-TW/`。打开 `/docs/` 会转到读者的语言，规则与官网的根地址相同：语言为 `zh-HK`、`zh-MO` 或 `zh-Hant` 的读者会转到 `/docs/zh-TW/`。页面从 `../zh-CN` 和 `../en-US` 读取，不会改动那里的文件。

```sh
npm ci
npm run build
npm run preview
```

构建需要 Node.js 22.18 或更新版本，结果放在 `dist/docs/`。遇到以下情况会停止：

- 某个页面只有一种语言，或只写好了一种语言，或两种语言的标题层级不同；
- 某个页面没有列入 `navigation.json`；
- 链接或锚点无效，或指向仍是草稿的页面。

草稿（`draft: true`）和只有草稿的栏目不会出现在网站上。

| 内容 | 位置 |
|---|---|
| 地址、语言（第一个是默认语言），以及放在官网的页面 | `site.json` |
| 繁体中文的用词和生成方法 | `taiwan/`、`tools/taiwan.mjs` |
| 栏目及其顺序 | `../navigation.json` |
| 外观 | `src/styles/petalbook.css` |
| 与 Starlight 不同的部件 | `src/components/` |
| 地址不存在时显示的页面 | `tools/pages.mjs` |
| `/docs/`、字体和主机使用的响应头（`dist/_headers`） | `tools/finish.mjs` |

## 繁体中文

`site.json` 中的 `from` 表示 `zh-TW` 由 `zh-CN` 生成，包括页面、栏目和网站自有部件的文字。每次构建都重新生成，所以不会落后。要修改繁体中文页面，请修改 `zh-CN` 或用词。

- `taiwan/words.txt` 和 `taiwan/convert.ts` 复制自 [PetalBook Core](https://github.com/PetalBook-Official/PetalBook-Core) 的 `web/dev/zhTw/`，繁体中文界面也由它们生成。不要在这里修改；那边改动后，重新复制。
- `taiwan/own-words.txt` 存放只有文档和官网需要的用词。
- 「」中的名称是界面上的名称，只由 `words.txt` 决定，所以与按钮上的文字一致。一个名称在界面上有两种含义时，在 `own-words.txt` 中连同引号写一条。
- 指向标题的链接会随标题改变。图片取自 `../zh-TW/images`，缺少的取自 `../zh-CN/images`。

官网的繁体中文文字也用本仓库的 `tools/taiwan.mjs` 生成。

## 放在官网的页面

版权投诉、服务条款和隐私政策由官网发布在各语言的文件夹中，例如 `https://petalbook.app/zh-CN/terms/`；三个文件夹是 `copyright/`、`terms/` 和 `privacy/`。内容规则是文档中的一页，地址是 `/docs/<语言>/content-rules/`；`/docs/content-rules/` 会转到读者的语言。在 `site.json` 的 `elsewhere` 中打开某一页后，文档中的链接才会指向那里；没有打开时，构建会去掉这个链接所在的句子或列表项，以及因此变空的一节。正文仍保存在本仓库。有些链接指向某一节，所以官网生成的标题锚点必须与这里相同（`github-slugger`）。

## 发布

首页和文档在同一次上传中一起上线，发布到 Cloudflare（Workers 静态资源）。两者都由官网的仓库发布：合并到本仓库的 `main` 后，一小时内自动上线。官网的工作流会构建本仓库的 `main`，再运行：

```sh
node tools/join.mjs <官网的 dist> <要发布的文件夹>
```

它把 `dist/docs/` 放到首页旁边，合并 `_headers` 和 `_redirects`，并在 `robots.txt` 中写上文档的网站地图。遇到以下情况会停止：文档没有通过检查；给出的文件夹不是发布构建；`elsewhere` 中打开的页面不存在；官网的内容安全策略会同时作用于文档。

地址的规则：主机区分大小写，所以 `/docs/en/…`、`/docs/en-us/…`、`/docs/zh/…`、`/docs/zh-cn/…` 和 `/docs/zh-tw/…` 会跳转到正确的地址（`_redirects`）。不带语言的地址，例如 `/docs/search/`，会转到该页面的读者语言版本；没有 JavaScript 时，显示各种语言的链接。在菜单中选择的语言存入 `localStorage` 的 `language`，写法见官网的说明。

## 字体

全部采用 SIL Open Font License，可免费商用，许可证在 `public/fonts/`。Geist 和 Geist Mono 的文件也在那里。Noto Sans SC 和繁体中文页面使用的 Noto Sans TC 来自 npm 包，每次构建时按页面中的文字裁剪；读者只加载所看页面需要的那一种。
