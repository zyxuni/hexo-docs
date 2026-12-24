# zyxuin 的 Hexo 知识库

Markdown 引用本地图片时写 `![说明](/images/图片.jpg)`，文件放在 `source/images/`。主题会自动添加 `/hexo-docs/` 站点前缀，不要在 Markdown 图片地址里重复添加；中文文件名也可以使用。

## 多彩快捷键卡片

在博客、笔记或 Wiki 的 Markdown 正文中填写：

```text
{% shortcut_cards %}
- title: 运行当前文档
  keys: '⌃ + ⇧ + R'
- title: 返回上一个光标位置
  keys: '⌘ + ['
{% endshortcut_cards %}
```

每组 `title` 和 `keys` 生成一张卡片，颜色自动轮换，键位用 `+` 分隔。示例笔记是 `source/notes/dev/idea-shortcuts.md`。卡片样式位于 `source/css/shortcut-cards.css`，标签实现在 `scripts/shortcut-cards.js`；新增标签脚本后需要重启 Hexo 预览服务。

笔记文件如果命名为 `source/notes/dev/index.md`，请设置独立地址，例如 `permalink: notes/dev/idea-shortcuts/`，避免与笔记本自动生成的 `/notes/dev/` 列表页重叠。卡片样式使用 `data-stellar-page-style` 标记，支持主题的局部页面跳转。

本站使用 Hexo + Stellar 2。日常修改 `source/`、`scaffolds/` 和两个配置文件即可；`public/` 是生成结果，不要直接在那里写文章。根目录现有的 HTML 也不是内容源文件。

## 先看效果

在项目根目录打开终端，运行：

```sh
npm run server
```

浏览器打开 http://localhost:4000/hexo-docs/ 。如果端口不同，以终端提示为准，并保留 `/hexo-docs/` 前缀。

左侧依次为头像、名字、搜索入口、Wiki、博客、笔记、备忘录和最近更新。Stellar 2 的快速搜索是点击后弹出输入框，也可以按搜索入口显示的快捷键打开。搜索由主题自动生成 `search.json`，不需要另外安装插件。

头像是 `source/images/whale.jpeg`，侧栏设置在 `_config.stellar.yml`。`recent` 是主题的“最近更新”组件：博客页面列最近更新的文章，Wiki 页面列 Wiki 内容，笔记页面列对应笔记；它不是访问记录或 Git 提交记录，也不是所有类型混在一起的活动流。

## 选哪一种内容

| 类型 | 适合写什么 | 源文件位置 | 入口 |
| --- | --- | --- | --- |
| 博客 | 完整文章、心得、生活记录 | `source/_posts/*.md` | `/blog/`（站内主页） |
| 笔记 | 知识点、报错解决办法、读书摘录 | `source/notes/dev/*.md` | `/notebooks/` |
| Wiki | 有章节目录的教程、项目文档 | `source/wiki/hexo/*.md` | `/wiki/` |
| 备忘录 | 待办清单、临时想法 | `source/memo/*.md` | `/memo/` |

备忘录使用单独的笔记本实现，无需另外的后端服务。网页是静态展示；修改待办状态需要编辑 Markdown，再生成、部署。发布到公开站点的内容可被别人访问，不要写密码等私密信息。

## 新建一篇博客

```sh
npx hexo new post "我的第一篇博客"
```

打开生成的 `source/_posts/我的第一篇博客.md`：

```markdown
---
title: 我的第一篇博客
date: 2026-12-23 21:00:00
tags:
  - 生活
categories:
  - 日常
---

这里写正文，可以使用 **加粗**、列表和图片。
```

开头两行 `---` 之间叫 Front Matter，是文章信息；下面才是正文。YAML 用空格缩进，不要用 Tab。日期填写自己的实际写作时间。

暂时不想发布，可以用 `npx hexo new draft "草稿标题"`，完成后用 `npx hexo publish "草稿标题"` 发布。

## 新建一条笔记

已经提供 `note` 模板。Hexo 默认把自定义模板放进 `_posts/`，所以下面用 `--path ../…` 指定到 `source/` 下的对应目录。请保留命令中的 `../`。执行：

```sh
npx hexo new note "我的笔记" --path ../notes/dev/my-note.md
```

生成 `source/notes/dev/my-note.md` 后，把 `title` 改为你想显示的中文标题。保留这段配置：

```yaml
collection:
  profile: notebook
  id: dev
```

`dev` 对应 `source/_data/notebooks/dev.yml`，表示归属“开发笔记”。`tags` 可以写 `Hexo/入门` 这样的多级标签。已有 `first-note.md` 可以直接参考或删除。

如果要新建整个笔记本，例如“读书笔记”，创建 `source/_data/notebooks/reading.yml`：

```yaml
name: 读书笔记
route:
  path: /notes/reading/
active_menu: notebooks
listing:
  order: 3
```

再创建笔记 Markdown（可复制已有笔记），把 `collection.id` 改为 `reading`，放在 `source/notes/reading/` 中。总入口 `/notebooks/` 会自动列出这个笔记本。无需手动创建总索引页面。

## 新建一条备忘录

```sh
npx hexo new memo "我的备忘录" --path ../memo/my-memo.md
```

编辑 `source/memo/my-memo.md`，例如：

```markdown
- [ ] 看完一章书
- [x] 配置知识库头像
```

模板已经设置 `collection.id: memo`，对应 `source/_data/notebooks/memo.yml`。笔记总入口也会显示“备忘录”这个笔记本。

## 给现有 Wiki 加一个章节

已创建“Hexo 入门” Wiki，包含首页和“写作与预览”两章。

```sh
npx hexo new wiki "新章节" --path ../wiki/hexo/my-chapter.md
```

编辑 `source/wiki/hexo/my-chapter.md` 的标题和正文，保留 `collection.profile: wiki` 和 `collection.id: hexo`。默认 URL 跟随文件路径，为 `/wiki/hexo/my-chapter/`。

然后在 `source/_data/wiki/hexo.yml` 的目录中添加该路径：

```yaml
navigation:
  tree:
    入门:
      - index.html
      - writing/
      - my-chapter/
```

目录的顺序就是章节顺序。目录项填写不带开头斜杠的相对路径：`index.html` 对应 Wiki 首页，`writing/` 对应 `/wiki/hexo/writing/`。不要写成 `/` 或 `/writing/`，否则当前主题直接拼接路径时会产生双斜杠，匹配失败后可能错误地选择其他章节作为首页。

Wiki 页面中的 `permalink` 同样不要带开头斜杠，例如 `permalink: wiki/hexo/`。浏览器访问地址仍然是 `/hexo-docs/wiki/hexo/`，不会改变。

### 在正文查看全部章节

Wiki 页面的左栏主菜单下方是整本 Wiki 的章节目录，右栏“本文目录”则是当前这一篇文章的小标题。正文顶部也可以放置主题内置章节目录：

```text
{% toc wiki:hexo 全部章节 open:true %}
```

`hexo` 是 Wiki ID，Java 页面改成 `wiki:java`。目录会读取对应集合配置中的 `navigation.tree`，不需要逐条手写链接。现有 Wiki 页面和 `wiki` 新建模板已加入该目录；新建其他 Wiki 时，记得同时修改模板生成文件中的 `collection.id` 和 `wiki:` 后面的 ID。

## 新建整个 Wiki

例如新增 JavaScript 知识库：

1. 新建 `source/_data/wiki/javascript.yml`，写入下面的集合配置。
2. 新建 `source/wiki/javascript/index.md`，写入下面的首页内容。
3. 后续章节的 `collection.id` 都填写 `javascript`，并加入该 Wiki 的目录。

集合配置：

```yaml
name: JavaScript 知识库
description: 整理 JavaScript 学习内容
route:
  path: /wiki/javascript/
active_menu: wiki
navigation:
  tree:
    基础:
      - index.html
```

首页内容：

```markdown
---
title: JavaScript 知识库
collection:
  profile: wiki
  id: javascript
permalink: wiki/javascript/
---

这里写知识库简介。
```

`source/_data/wiki/` 下每个 YAML 文件代表一个 Wiki。还需要把它的 ID 加入 `source/_data/wiki.yml` 上架列表，才能在 `/wiki/` 总入口显示。例如新增 JavaScript 后：

```yaml
- hexo
- java
- javascript
```

这里填写集合配置文件名（不含 `.yml`），与文章中的 `collection.id` 一致。列表顺序决定总入口的展示顺序；未上架的 Wiki 仍可通过直接链接访问。

## 生成与部署

```sh
npm run build
npm run deploy
```

先在本地预览，确认后再部署。当前部署配置会将生成结果发布到 `zyxuni/hexo-docs` 仓库的 `gh-pages` 分支；需要本机已有对应仓库权限。本次修改没有自动部署。

如果修改配置后预览没有更新，请停止预览服务并重新启动；仍有旧缓存时执行 `npm run clean`，再运行 `npm run server`。

## 侧栏快捷入口

头像、姓名和个签在 `_config.stellar.yml` 的 `leftbar.brand` 中设置。六个快捷图标在 `source/_data/sidebar.yml` 中配置，文字菜单和“最近更新”继续使用主题配置。快捷入口不替代文字菜单。

相册内容编辑 `source/album/index.md`，图片放入 `source/images/` 后按现有图片格式添加；说说内容编辑 `source/talks/index.md`，可按日期增加短段落。二者均为静态页面，保存后重新生成、部署即可更新。

快捷图标样式位于 `source/css/sidebar-shortcuts.css`，插入逻辑位于 `scripts/sidebar-shortcuts.js`，无需修改主题安装包。

## 首页动画与主题默认背景

网站根目录 `/hexo-docs/` 是独立动态欢迎页，点击“进入知识库”进入 `/hexo-docs/blog/`。内容页共用首页的深色背景及原生 Ferrofluid 波动，使用深色文字配色。画布位于正文和导航底层，不使用覆盖文字的混合模式、整体透明度或背景模糊；正文与侧栏使用半透明深色底保护阅读对比度。

- 首页文案与布局：`source/_welcome/index.html`。
- 首页动画配置：`source/_data/welcome.yml`，使用主题内置 `hero.background.effect.type: ferrofluid`，白、青、冰蓝三色。改为 `galaxy` 且 `options: {}` 可切回星空。
- 独立首页生成器：`scripts/welcome.js`，直接读取主题的效果注册表、默认参数及渲染器。
- 首页加载与样式：`source/js/welcome-background.js`、`source/css/welcome.css`。
- 已删除自写的星云、星点、流星、点击烟花和暂停按钮样式，仅保留加载主题内置效果所需的代码。

首页动画尊重系统“减少动态效果”，后台自动停止绘制。不支持 WebGL 时显示静态底色。Strands 需要 WebGL 2。当前 Stellar 2.0.0 已是 npm latest 稳定版（2026-12-23 查询）。

内容页开关在 `source/_data/content-effect.yml`：`enabled: false` 可关闭，`inherit_home: true` 会直接继承 `welcome.yml` 的效果参数与底色。分层样式位于 `source/css/content-effect.css`；请保持画布 `z-index: -1`，不要把画布放到正文前面。

内容页右下角的「内容主题」可以切换星海流光、默认暖纸、薄荷花园、晴空浅蓝、淡紫书笺。选择保存在当前浏览器中，跨页面和刷新后沿用；浅色主题隐藏并停止背景动画。独立欢迎首页不加载此切换器，布局和动画不受影响。主题名称与切换逻辑在 `source/js/reading-theme.js`，配色在 `source/css/content-effect.css`；默认暖纸直接沿用 Stellar 原生浅色样式。
