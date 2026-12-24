---
title: express
collection:
  profile: wiki
  id: front
permalink: wiki/front/express
---

## 安装express框架

```css
npm i express
```

---

## 解析请求体参数

1. 第一种 安装body-parser

作用解析请求体参数

```css
npm i body-parser
```

使用:

可以作为全局中间件或者路由中间件，中间件解析之后，会在req增加body属性，就是请求的参数

```css
 mconst express = require('express');
const bodyParser = require('body-parser');
const app = express();

// 解析JSON格式的请求体
const jsonParser = bodyParser.json();

// 解析queryString 格式请求体
const urlencodedParser = bodyParser.urlencoded({ extended: false });

app.get('/home',urlencodedParser, (req, res) => {
	console.log(req.body); // 请求体解析之后的参数
	res.end('hello world');
})

app.listen(3000, () => {
	console.log('程序已启动');
})

```

1. 第二种 使用express内部方法

其实也是依赖着body-parser实现，只是内置在了express中

```css
const express = require('express');
const app = express();

// 针对请求体中间件 解析请求体参数，会在req上增加body属性
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
```

## 路由的使用

```css
const express = require('express');
const router = require('./router.js')
const app = express();
// 分开文件写
app.use(router);

// 直接写
app.get('/home',urlencodedParser, (req, res) => {
	res.end('hello world');
})

app.listen(3000, () => {
	console.log('程序已启动');
})

// 另一个文件 router.js
const express = require('express');
const router = express.Router();
router.get('/home', (req, res) => {
	res.end('hello world');
});
module.exports = router;
```

## EJS模版引擎

```css
npm i ejs
```

分离页面和数据

官网：https://ejs.co/

中文站：https://ejs.bootcss.com/

```css
const express = require('express');
const path = require('path');
const ejs = require('ejs');
const app = express();
// 设置模版引擎
app.set('view engine', 'ejs');// pug twing等模版引擎技术
// 设置模版文件的保存位置 模版文件：具有模版语法内容的
app.set('views', path.resolve(__dirname, './views'));

app.get('/home', (req, res) => {
	let title = "hello world";
	//res.render('模版的文件名'，'数据')
	res.render('home', { title });
})

app.listen(3000, () => {
	console.log('程序已启动');
})
```

/views/home.ejs文件

```css
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Document</title>
</head>
<body>
	<h1>你好 <%= title %></h1>
</body>
</html>
```

也可以这样使用

```css
const express = require('express');
const path = require('path');
const ejs = require('ejs');
const app = express();

app.get('/home', (req, res) => {
	let title = "hello world";
	const result = ejs.render(`<h1>你好<%= title %></h1>`,{title})
	res.end(result)
})

app.listen(3000, () => {
	console.log('程序已启动');
})

```

## formidable处理文件上传

```css
npm i formidable
```

```css
var express = require('express');
const { formidable } = require('formidable');
var router = express.Router();

router.post('/portrait', function(req, res) {
  const form = formidable({
    multiples: true,
    uploadDir: __dirname + '/../public/images', // 文件上传保存路径
    keepExtensions:true,// 保留文件后缀
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      next(err);
      return;
    }
    console.log(files.portrait[0].newFilename);
    console.log(files.logo[0].newFilename);
    res.send('完成')
  });
});

module.exports = router;

```

## lowdb使用json文件模拟数据库

```css
npm i lowdb
```

```css
  const low = require('lowdb');
  const FileSync = require('lowdb/adapters/FileSync');

  const adapter = new FileSync(path.resolve(__dirname,'../data/test.json'));
  const db = low(adapter);
  // 初始化
  // db.defaults({ list: [], own: {} }).write()
  console.log('db===>',  db.get('own').get('like').value());
```

## Mongodb文档数据库

安装教程

### 数据库命令

1. 显示所有数据库

```css
show dbs
```

1. 切换到指定的数据库，如果数据库不存在会自动创建数据库，如果数据库为空，`show dbs` 不会显示该数据库

```css
use 数据库名字
```

1. 显示当前所在的数据库

```css
db
```

1. 删除当前数据库

```css
db.dropDatabase()
```

### 集合命令

1. 创建集合

```css
db.createCollection('集合名称')
```

1. 显示当前数据库中的所有集合

```css
show collections
```

1. 删除某个集合

```css
db.集合名.drop()
```

1. 重命名集合

```css
db.集合名.renameCollection('新的集合名字')
```

### 文档操作

1. 插入文档

```css
db.集合名.insert(文档对象)
// db.users.insert({name:'张三',age:15})
```

1. 查询文档

```css
db.集合名.find(查询条件) // 查询条件为空，会显示所有文档
// db.users.find({name:'张三'})
```

`_id` 是`MongoDB`自动生成的唯一编号，用来唯一标识文档

1. 更新文档

```css
db.集合名.update(查询条件，新的文档)// 新的文档会直接替换掉旧的文档
// db.users.update({name:'张三',{age:20}})// 这个数据会变成只有age为20的数据了，因为是直接替换掉了

 db.users.update({name:'张三',{$set:{age:20}}}) // 这个只会更新这个字段
```

1. 删除文档

```css
db.集合名.remove('查询条件')
```

## cookie-parser获取请求报文中的cookie信息

```css
npm i cookie-parser
```

```css
// 引入cookie-parser
const express = require('express')
const cookieParser = require('cookie-parser');
const app = express();
app.use(cookieParser)
```

```css
router.get('/home', function (req, res, next) {
  res.cookie('name', '1234', { maxAge: 1000 * 60 })
  res.clearCookie('name');
  console.log(req.cookies); // 获取cookie
  
  res.send('respond with a resource');
});
```

## session

```css
const express = require('express');
const session = require('express-session');
const { MongoStore } = require('connect-mongo'); // 将sessionId存入数据库中
// npm i express-session

const app = express();
// 设置session中间件
app.use(session({
	name: 'sid', // 设置cookie的name，默认值是connect.id
	secret: 'atguigu',//参与加密的字符串（又称签名） 加盐
	saveUninitialized: false,//是否为每次请求都设置一个cookie用来存存session的id
	resave: true,// 是否在每次请求时重新保存session
	store: MongoStore.create({
		mongoUrl: 'mongodb://127.0.0.1:27017/bilibili'//数据库的连接配置
	}),
	cookie: {
		httpOnly: true,// 开启后前端无法通过js操作cookie
		maxAge: 1000 * 60,// 控制sessionId的过期时间的
	}
}));
app.get('/get-session', function (req, res, next) {
	req.session.name = req.query.username; // 存session ,会在数据库中sessions表中看到
	res.send('成功'); // 数据库会更新
})

app.get('/del-session', function (req, res, next) {
	req.session.destroy(() => {
		res.send('成功'); // 数据库会更新
	})
})
```

## jwt加密token

JWT是目前最流行的跨域认证解决方案，可用于基于`token`的身份认证，JWT使`token`的生成与校验更规范

```css
npm i jsonwebtoken
```

```css
// 不直接使用
const jwt = require('jsonwebtoken');
// const token = jwt.sign(用户数据，加密字符串，配置对象)
const token = jwt.sign({
	username: 'zhangsan',
}, 'zhfu', {
	expiresIn: 60
});
const t = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InpoYW5nc2FuIiwiaWF0IjoxNzk3MzA1MjM2LCJleHAiOjE3OTczMDUyOTZ9.xTLE_REq7MuCKuXHFGaGdiZR3H99rBk1qEzVtYL7-Go';
jwt.verify(t, 'zhfu', (err,data) => {
	if (err) {
		console.log('校验失败');
	} else {
		console.log('成功');
		
	}
})

console.log(token);

```

## https服务证书

https可以加密HTTP报文

工具官网：https://certbot.eff.org/

以下操作必须在服务器上执行,以下是windows的操作

操作流程：

1. 下载工具`https://dl.eff.org/certbot-beta-installer-win_amd64.exe`
2. 安装工具
3. 管理员运行命令`certbot certonly —standalone`
4. 代码配置如下

```css
const https = require('https');
https.createServer({
	key:fs.readFileSync(证书路径.pem的证书),
	cert:fs.readFileSync(证书路径.pem的证书),
	ca:fs.readFileSync(证书路径.pem的证书)
},app).listen(443,()=>{
console.log('listening')});
```

1. 证书更新 证书有效期为3个月，可以通过下面的命令更新

```css
## 一般更新 还剩一个月有效期的时候有用
certbot renew 

## 强制更新
certbot --force-renewal
```

mac操作链接：https://certbot.eff.org/instructions?ws=nginx&os=osx

## 快速生成express框架

```css
npm install -g express-generator
express -h // 查看是否安装成功
```

### 生成框架

```css
express -e 项目名称
```

### json-server快速搭建restful服务，用于联调数据

json-serve本身是一个js编写的工具包，可以快速搭建restful API 服务

官方地址：官网地址

**全局安装：**

```css
npm i -g json-server
```

创建JSON文件，编写基本结构，例如：data.json文件

```css
{
	"song":[
		{"id":1,"name":"张三"},
		{"id":2,"name":"李四"}
	]
}
```

以json文件所在的文件夹为工作目录执行如下命令，默认监听端口为3000

```css
json-server --watch json的文件名（db.json）
```