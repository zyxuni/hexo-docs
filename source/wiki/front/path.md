---
title: path 基本命令
collection:
  profile: wiki
  id: front
permalink: wiki/front/path
---

| API | 说明 |  |
| --- | --- | --- |
| path.resolve | 拼接规范的绝对路径 |  |
| path.sep | 获取操作系统的路径分隔符 | windows是\,linux是/ |
| path.parse | 解析路径并返回对象 |  |
| path.basename | 获取路径的基础名称 |  |
| path.dirname | 获取路径的目录名 |  |
| path.extname | 获取路径的扩展名 |  |

```css
const path = require('path');

console.log(__dirname); // /Users/zhangyunxia/Downloads/zyx-dayup
console.log(path.resolve(__dirname,'./path.js')); // /Users/zhangyunxia/Downloads/zyx-dayup/path.js
console.log(path.sep); // /    

console.log(__filename); // /Users/zhangyunxia/Downloads/zyx-dayup/path.js
const str = '\/Users\/zhangyunxia\/Downloads\/zyx-dayup\/path.js'
console.log(path.parse(str));
console.log(path.extname(__filename)); // 获取扩展名
console.log(path.dirname(__filename)); // 获取文件夹名
console.log(path.basename(__filename));// 获取文件名

/**
 * {
  root: '/', // 盘符
  dir: '/Users/zhangyunxia/Downloads/zyx-dayup', // 文件夹名字
  base: 'path.js', // 文件名
  ext: '.js', // 扩展名
  name: 'path' // 
}
 */

```