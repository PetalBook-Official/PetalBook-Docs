---
title: Markdown syntax
---

[简体中文](../zh-CN/markdown.md)

This page lists the Markdown that PetalBook displays.

You do not need Markdown to write: every format is also available from buttons and menus, see [Edit a page](editor.md).

## Where you can use Markdown

- **Visual mode**: type `#`, `-`, `1.`, `>` and so on at the start of a line, followed by a space, or type `**` around words. The format applies at once.
- **Pasting**: text that looks like Markdown is pasted with its formatting. To paste it as it is, press Ctrl+Shift+V (⌘⇧V on a Mac, ⌥⇧⌘V in Safari).
- **“Markdown source” and “Side by side” modes**: you edit the source, and all the syntax below works. “Side by side” is available only in a wide window. See [Edit a page](editor.md).
- **Template body**: see [Page types and templates](types-and-templates.md).

## Headings, emphasis, and lists

```markdown
# Heading 1
## Heading 2

**bold**  *italic*  ~~strikethrough~~  `inline code`

- bulleted list
1. numbered list
- [ ] open task
- [x] finished task

> quote

---
```

Headings go down to level six (`######`); the menus offer levels one to four. `---` is a divider. To make a task in visual mode, type `[ ]` and a space at the start of a line.

## Links and images

```markdown
[link text](https://example.com)
![description](https://example.com/picture.png)
```

Typing `[text](address)` by hand in visual mode does not create a link: use the “Link” button, or paste the whole link. To link to another page, it is easier to type `[[` and choose the page: see [Page links](links.md). To upload pictures or use pictures on other websites, see [Images and attachments](attachments.md#add-a-picture-by-its-link).

## Tables

```markdown
| Name | Count |
| :--- | ----: |
| Apples | 3<br>(to check) |
```

The first row is the header, colons set the alignment, and `<br>` breaks a line inside a cell. Typing bars by hand in visual mode does not create a table: insert “Table”, or paste the whole table.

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

In visual mode, choose “Footnote” in the list of things to insert. The note is written at the end of the page.

## Syntax the editor does not render

- HTML tags have no effect. They are shown as code, and nothing is lost.
- `==highlight==`, `^superscript^`, `~subscript~`, emoji codes such as `:smile:`, and `[TOC]` appear as plain text.
- `> [!NOTE]` appears as an ordinary quote.
- `[[Page name]]` written in the source does not become a link.
- There is no underline.

Related pages: [Edit a page](editor.md), [Page links](links.md), [Keyboard shortcuts](shortcuts.md).
