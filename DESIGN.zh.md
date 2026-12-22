# 柔竹行会 — 设计

[English](DESIGN.md) | 中文

## 名称与首页

行会的中文名为「柔竹行会」，英文名为 The Nayotake Guild。首页采用侧光设计。宽屏上，行会名称位于天窗左侧。手机上，名称位于天窗下方。

## 静态网站

网站用 Astro 和 TypeScript 构建七个静态页面。构建时，约法页面读取 `COVENANT.md` 和 `COVENANT.zh.md`。GitHub Pages 只发布 `dist/` 目录中的文件。
