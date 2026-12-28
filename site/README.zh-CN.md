# 文档网站

[English](README.md) | 简体中文

用 [Starlight](https://starlight.astro.build/zh-cn/) 构建 `https://docs.petalbook.app`：中文在 `/`，英文在 `/en/`。页面从 `../zh-CN` 和 `../en-US` 读取，不会改动那里的文件。

```sh
npm ci
npm run build
npm run preview
```

构建需要 Node.js 22.12 或更新版本，结果放在 `dist/`。遇到以下情况会停止：

- 某个页面只有一种语言，或只写好了一种语言，或两种语言的标题层级不同；
- 某个页面没有列入 `navigation.json`；
- 链接或锚点无效，或指向仍是草稿的页面。

草稿（`draft: true`）和只有草稿的栏目不会出现在网站上。

| 内容 | 位置 |
|---|---|
| 地址、语言，以及放在官网的页面 | `site.json` |
| 栏目及其顺序 | `../navigation.json` |
| 外观 | `src/styles/petalbook.css` |
| 与 Starlight 不同的部件 | `src/components/` |
| 地址不存在时显示的页面 | `tools/pages.mjs` |
| 字体和主机使用的响应头（`dist/_headers`） | `tools/finish.mjs` |

## 放在官网的页面

内容规则、版权投诉、服务条款和隐私政策发布在 `https://petalbook.app` 的 `content-rules/`、`copyright/`、`terms/` 和 `privacy/`，英文在 `en/` 下的同名文件夹。文档中的链接指向那里，正文仍保存在本仓库。有些链接指向某一节，所以官网生成的标题锚点必须与这里相同（`github-slugger`）。

## 发布

连接本仓库的 Cloudflare Pages 项目这样设置：

| 设置 | 值 |
|---|---|
| 根目录 | `site` |
| 构建命令 | `npm run build` |
| 输出目录 | `dist` |
| 自定义域名 | `docs.petalbook.app` |

## 字体

全部采用 SIL Open Font License，可免费商用，许可证在 `public/fonts/`。Geist 和 Geist Mono 的文件也在那里。Noto Sans SC 来自 npm 包，每次构建时按页面中的文字裁剪。
