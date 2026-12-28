# 文档网站

[English](README.md) | 简体中文

用 [Starlight](https://starlight.astro.build/zh-cn/) 构建 `https://petalbook.app/docs/`：英文在 `/docs/en-US/`，中文在 `/docs/zh-CN/`。打开 `/docs/` 会转到读者的语言，规则与官网的根地址相同。页面从 `../zh-CN` 和 `../en-US` 读取，不会改动那里的文件。

```sh
npm ci
npm run build
npm run preview
```

构建需要 Node.js 22.12 或更新版本，结果放在 `dist/docs/`。遇到以下情况会停止：

- 某个页面只有一种语言，或只写好了一种语言，或两种语言的标题层级不同；
- 某个页面没有列入 `navigation.json`；
- 链接或锚点无效，或指向仍是草稿的页面。

草稿（`draft: true`）和只有草稿的栏目不会出现在网站上。

| 内容 | 位置 |
|---|---|
| 地址、语言（第一个是默认语言），以及放在官网的页面 | `site.json` |
| 栏目及其顺序 | `../navigation.json` |
| 外观 | `src/styles/petalbook.css` |
| 与 Starlight 不同的部件 | `src/components/` |
| 地址不存在时显示的页面 | `tools/pages.mjs` |
| `/docs/`、字体和主机使用的响应头（`dist/_headers`） | `tools/finish.mjs` |

## 放在官网的页面

内容规则、版权投诉、服务条款和隐私政策由官网发布在各语言的文件夹中，例如 `https://petalbook.app/zh-CN/terms/`；四个文件夹是 `content-rules/`、`copyright/`、`terms/` 和 `privacy/`。文档中的链接指向那里，正文仍保存在本仓库。有些链接指向某一节，所以官网生成的标题锚点必须与这里相同（`github-slugger`）。

## 发布

首页和文档在同一次上传中一起上线：把 `dist/docs/` 并入官网的发布文件夹，官网中没有别的内容使用 `docs` 这个名称。

- 把 `dist/_headers` 与官网的响应头合并。其中的规则只用于 `/docs/*`。主机会叠加所有相符的规则，两份内容安全策略会同时生效，所以官网不能给 `/*` 设置内容安全策略。
- 在官网的 `robots.txt` 中写上 `https://petalbook.app/docs/sitemap-index.xml`。
- `/docs/` 下不存在的地址显示 `/docs/404.html`。
- 在菜单中选择的语言存入 `localStorage` 的 `language`，写法见官网的说明。

## 字体

全部采用 SIL Open Font License，可免费商用，许可证在 `public/fonts/`。Geist 和 Geist Mono 的文件也在那里。Noto Sans SC 来自 npm 包，每次构建时按页面中的文字裁剪。
