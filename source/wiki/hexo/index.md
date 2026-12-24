---
title: 安装与初始化Hexo
collection:
  profile: wiki
  id: hexo
permalink: wiki/hexo/
---

[//]: # ({% toc wiki:hexo 全部章节 open:true %})

## 初始化hexo

需要nodejs和git

1. 安装hexo

    ```css
    npm install -g hexo-cli hexo
    ```

2. 在文件夹中初始化hexo

    ```css
    hexo init
    ```

3. 启动网站，验证一下网站是否正常运行

    ```css
    hexo server
    hexo s // 这个是上面命令的缩写
    ```

4. 选择主题

    hexo主题选择

    ```css
    npm install hexo-theme-stellar // 安装主题
    npm ls hexo-theme-stellar // 验证主题是否安装成功
    ```

1. 启用主题

   编辑博客根目录的 _config.yml，找到 theme 字段，改为：

    ```css
    theme:stellar
    ```

2. 检查并启动

    ```css
    npx hexo stellar doctor
    npx hexo server
    ```

   `doctor` 是只读检查，会验证主题选择、配置 Schema 等是否正常。然后浏览器打开 `http://localhost:4000` 就能看到 Stellar 的默认效果。

3. 关于进一步配置

   Stellar 的默认配置已经能跑起来。如果你后续想改侧边栏、字体、颜色等，**不要直接改主题包里的文件**，而是在博客根目录新建一个 `_config.stellar.yml`，只写你想覆盖的字段即可。没有这个文件时，全部使用默认值。

   如果你想要一个已经配好的起点，也可以直接参考官方示例仓库 `hexo-theme-stellar-examples`，里面有 blog 和 docs 两种场景的完整配置。

4. 安装讯飞免费AI

    ```bash
    npm install hexo-ai-summary-liushen --save
    
    curl -X POST 'https://spark-api-open.xf-yun.com/v1/chat/completions' \
      -H "Authorization: Bearer 令牌id" \
      -H "Content-Type: application/json" \
      -d '{
        "model": "lite",
        "messages": [{"role": "user", "content": "你好"}]
      }'
    ```

1. 终端部署

    ```css
    npx hexo clean
    npx hexo generate
    npx hexo deploy
    ```
