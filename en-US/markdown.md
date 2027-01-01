---
title: Markdown syntax
---

[简体中文](../zh-CN/markdown.md)

This page lists the Markdown that PetalBook displays.

You do not need Markdown to write: every format is also available from buttons and menus, see [Edit a page](editor.md).

## Where you can use Markdown

- **Visual mode**: most of the syntax on this page takes effect as you type it, for example `#`, `-`, `1.`, or `>` at the start of a line followed by a space, or `**` around words. To keep what you typed, press Backspace right away; for a table made with Enter, use “Undo”. Nothing is converted in code, and a table cell cannot hold lists, tasks, callouts, or tables.
- **Pasting**: text that looks like Markdown is pasted with its formatting. To paste it as it is, press Ctrl+Shift+V (⌘⇧V on a Mac, ⌥⇧⌘V in Safari).
- **“Markdown source” and “Side by side” modes**: you edit the source, and all the syntax below works. “Side by side” is available only in a wide window. See [Edit a page](editor.md).
- **Template body**: see [Page types and templates](types-and-templates.md).

## Headings, emphasis, and lists

```markdown
# Heading 1
## Heading 2

**bold**  *italic*  ***bold italic***  ~~strikethrough~~  `inline code`

- bulleted list
1. numbered list
- [ ] open task
- [x] finished task

> quote

---
```

Headings go down to level six (`######`); the menus offer levels one to four. `---` is a divider. A numbered list can also start with `1)`. To make a task in visual mode, type `- [ ] ` (or `[ ] `) at the start of a line; `[x]` marks it finished.

## Callouts

```markdown
> [!NOTE]
> Something the reader should notice.
```

A quote is shown as a callout when its first line is one of these markers and nothing else, in upper or lower case: `[!NOTE]` “Note”, `[!TIP]` “Tip”, `[!IMPORTANT]` “Important”, `[!WARNING]` “Warning”, `[!CAUTION]` “Caution”. With other words on the same line it stays an ordinary quote. In visual mode, type `>` and a space, then the marker and a space. To insert one from the menus, see [Use callouts](editor.md#use-callouts).

GitHub, public pages, and exported HTML show callouts too. Programs that do not support them show an ordinary quote whose first line is the marker.

## Links and images

```markdown
[link text](https://example.com)
![description](https://example.com/picture.png)
```

A link can have a title: `[link text](https://example.com "title")`. In visual mode, the link is made when you type the closing bracket; an address that cannot be used in a link stays as text. To link to another page, it is easier to type `[[` and choose the page: see [Page links](links.md). To upload pictures or use pictures on other websites, see [Images and attachments](attachments.md#add-a-picture-by-its-link).

## Tables

```markdown
| Name | Count |
| :--- | ----: |
| Apples | 3<br>(to check) |
```

The first row is the header, colons set the alignment, and `<br>` breaks a line inside a cell. In visual mode, type `| Name | Count |` (two columns or more) on a line and press Enter to make a table with those headings.

## Code and diagrams

````markdown
```python
print("hello")
```

```mermaid
graph TD
  A --> B
```
````

A code block is colored for the language you name. With `mermaid` as the language, the code is drawn as a diagram. In visual mode, type ```` ``` ```` and the language name, then a space or Enter, to start a code block. Press Ctrl+Enter (⌘Enter on a Mac) to leave it.

## Formulas

```markdown
An inline formula $E = mc^2$

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$
```

Formulas use TeX. A dollar sign starts a formula only when it touches the formula, so `$5 and $6` stays plain text. `\$` is always a dollar sign. In visual mode, type `$$` and a space at the start of an empty line to insert a formula block. Press a formula to change it.

## Footnotes

```markdown
A sentence that needs a note.[^1]

[^1]: The note.
```

In visual mode, type `[^1]` after some text (numbers only), or choose “Footnote” in the list of things to insert. The note is written at the end of the page; if that number already has a note, only another reference is added.

## Syntax the editor does not render

- HTML tags have no effect. They are shown as code, and nothing is lost.
- `==highlight==`, `^superscript^`, `~subscript~`, emoji codes such as `:smile:`, and `[TOC]` appear as plain text.
- `[[Page name]]` written in the source does not become a link.
- There is no underline.

Related pages: [Edit a page](editor.md), [Page links](links.md), [Keyboard shortcuts](shortcuts.md).
