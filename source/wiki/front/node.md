---
title: node 基础理解
collection:
  profile: wiki
  id: front
permalink: wiki/front/node
---

## 全局安装

```css
node install -g nodemon
```

-g参数告诉npm,这个包要全局安装

## 查看node版本

```css
node --version
```

# node和浏览器中的js区别

![](images/浏览器中js.png)

![](images/node中的js.png)

Node.js中 不能使用BOM和DOM中的API，可以使用console和定时器API。

Node.js中的顶级对象为global,不是window,也可以使用globalThis访问顶级对象。

Node.js不能使用history，window，navigator。

## 暴露数据
> module.exports可以暴露任意数据，比如module.exports = 123；
> 不能使用exports = value的形式暴露数据。

```css
function tieMo() {
	console.log('贴膜。。。');
}
// 1. 
module.exports = {
	tieMo
};
// 使用 me.tieMo()
// 2.
module.exports = tieMo;
// 使用 me();
// 3
exports.tieMo = tieMo;
//使用时 me.tieMo();

// 使用时导入
const me = require('./index.js')
```

## 导入（引入）模块

```css
const me = require('./index.js')
```

注意事项：

1. 对于自己创建的模块，导入时路径建议写相对路径，且不能省略“./”和“..**/**”。
2. js和json文件导入时，可以不写后缀，如果json和js名字一样，js优先
3. 如果导入其他类型的文件，会以js文件进行处理
4. 导入node.js的内置模块时，直接require模块的名字即可，无需加./和../
5. 如果导入的路径是个文件夹，则会首先检测该文件夹下的package.json文件中的main属性对应的文件，如果main属性不存在，或者package.json不存在，则会检测文件夹下的index.js和index.json，如果还是没有找到，就会报错

## require导入自定义模块的基本流程

1. 将相对路径转为绝对路径，定位目标文件
2. 缓存检测
3. 读取目标文件代码
4. 包裹为一个函数并执行（自执行函数），通过arguments.calle.toString()查看自执行函数
5. 缓存模块值
6. 返回module.exports的值。

## npm初始化包

创建一个空目录，执行npm init交互式创建package.json文件，也可以npm init y快速创建。

package.name不能使用中文和大写，文件夹名字也不能是中文和大写

初始化如下：

```css
{
  "name": "test",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": ""
}

```

## nodemon自动启动应用

```css
npm i -g nodemon // 全局安装
// nodemon test.js 启动服务后，修改之后不需要停止服务再启动，会自动监听修改
node root -g可以查看全局安装包
```

## cnpm

安装cnpm提高下载速度

```css
npm install -g cnpm --registry=https://registry.npmmirror.com
```

## npm配置淘宝镜像

查看配置

```css
npm config get registry
```

**配置方式:**

- 直接配置

```css
npm config set registry https://registry.npmmirror.com
```

- 工具配置
1. 安装nrm

```css
npm i -g nrm
```

1. 修改镜像

```css
nrm use taobao
```

3.检查是否配置成功

```css
npm config list
```

1. 获取全部镜像

```css
nrm ls
```

## npm包的发布

1. 创建
    1. 创建文件夹，并创建文件index.js，在文件中声明函数，使用module.exports暴露
    2. npm初始化工具包，package.json填写包的信息（包的名字是唯一的）
    3. 注册账号在https://www.npmjs.com
    4. 激活账号
    5. 修改为官方镜像
    6. 命令行下npm login填写相关用户信息
    7. 命令行下npm publish提交包
2. 更新包
    1. 更新包中的代码
    2. 测试代码是否可用
    3. 更改package.json中的版本号
    4. 发布更新npm publish
3. 删除包

   npm unpublish 不行就要npm unpublish —force


删除有条件，发布24小时内，或者只有一个维护者，并且一周下载量小于300