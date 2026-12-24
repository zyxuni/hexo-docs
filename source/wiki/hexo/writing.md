---
title: 写作与预览
collection:
  profile: wiki
  id: hexo
permalink: wiki/hexo/writing/
---

[//]: # ({% toc wiki:hexo 全部章节 open:true %})

## 写博客

在项目目录运行 `npx hexo new post "我的第一篇博客"`，编辑生成的 `source/_posts/我的第一篇博客.md`。

## 写笔记

运行 `npx hexo new note "我的笔记" --path ../notes/dev/my-note.md`，编辑新文件，保留 `collection` 配置。

## 写备忘录

运行 `npx hexo new memo "我的备忘录" --path ../memo/my-memo.md`，编辑新文件。

## 写 Wiki

运行 `npx hexo new wiki "新章节" --path ../wiki/hexo/my-chapter.md`，并在 `source/_data/wiki/hexo.yml` 的 `navigation.tree` 中增加 `my-chapter/`（相对于 `route.path`，不带开头斜杠）。

## 本地预览

运行 `npm run server`，打开终端显示的地址，本站设置了项目路径，请访问 `/hexo-docs/`。

详细说明和新建整个笔记本、Wiki 的方法见项目根目录 `README.md`。
