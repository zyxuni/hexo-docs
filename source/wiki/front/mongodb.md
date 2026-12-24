---
title: mongodb
collection:
  profile: wiki
  id: front
permalink: wiki/front/mongodb
---
## mongoDB安装

1. **通过`Homebrew`安装`MongoDB`**： MongoDB官方已经不支持通过`Homebrew`直接安装，但你可以使用第三方tap来安装。在终端运行以下命令：

    ```bash
    brew tap mongodb/brew
    #添加 MongoDB 的官方 Homebrew tap
    
    brew install mongodb-community
    ```

2. 将该接口标记为可信源

    ```bash
    brew trust mongodb/brew
    ```

3. To update Homebrew and all existing formulae:

    ```bash
    brew update
    ```

4. 要安装 MongoDB，请在您的 macOS 终端应用程序中运行以下命令：

    ```bash
    
    brew install mongodb-community
    #通过 Homebrew 安装 MongoDB 社区
    ```

5. **启动`MongoDB`服务**：
- 你可以使用`brew`服务来启动`MongoDB`：

    ```bash
    brew services start mongodb/brew/mongodb-community
    ```

  停止服务

    ```bash
    brew services stop mongodb-community
    ```

- 手动启动 MongoDB，不作为后台服务运行。路径 /usr/local/etc/mongod.conf 是 MongoDB 配置文件的默认位置，这可能会因安装方式和系统不同而有所变化。
  可以查看自己的配置

    ```bash
    brew --prefix
    ```

  如果返回的是`/opt/homebrew`那么应该使用

    ```bash
    mongod --config /opt/homebrew/etc/mongod.conf --fork
    ```

  否则是inter Mac那么应该使用

    ```bash
    mongod --config /usr/local/etc/mongod.conf --fork
    ```

  或者使用

    ```bash
    mongod --config "$(brew --prefix)/etc/mongod.conf"
    ```

1. 查看是否正在运行
   要验证 MongoDB 是否正在运行，请执行以下操作之一：
   **如果将 MongoDB 作为 macOS 服务启动**：

    ```bash
    brew services list
    ```

   应该会看到服务 mongodb-community 列为 started。

   **如果将 MongoDB 作为后台进程手动启动：**

    ```bash
    ps aux | grep -v grep | grep mongod
    ```

   应该在输出中看到 mongod 进程。

    1. 进入monogodb命令行

    ```bash
    mongosh
    ```

    1. 查看mongodb端口

    ```bash
     lsof -nP -iTCP -sTCP:LISTEN | grep mongod
    ```

    1. 可以使用MongoDB Compass的app可视化
       MongoDB Compass下载官网

## mongoose库操作mongodb数据库

**安装：**

```css
npm i mongoose
```

基础使用

```css
const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/test'); // 连接数据库

// mongoose.connection.on('open', () => {
// 	console.log('连接成功');
// })

// 只会执行一次，和on的区别
mongoose.connection.once('open', () => {
	// 创建文档的结构对象 设置集合中文档的属性以及属性的类型
	let bookSchema = new mongoose.Schema({
		name: String,
		author: String,
		price: Number
	});

	// 创建模型对象 对文档操作的封装对象
	let bookModel = mongoose.model('books', bookSchema);

	// 新增一条数据
	// bookModel.create({
	// 	name: '西游记',
	// 	author: '吴承恩',
	// 	price: 19.9
	// });

	// 单个删除
	// bookModel.deleteOne({ name: '西游记' }).then(() => {
	// 	console.log('删除成功');
	// })
	// 多个删除
	// bookModel.deleteMany({ name: '西游记' }).then(() => {
	// 	console.log('删除成功');
	// })

	// 更新一条
	// bookModel.updateOne({ author: '张三' }, {price:70}).then(() => {
	// 	console.log('更新成功');
	// })
	// 更新多条
	// bookModel.updateMany({ author: '张三' }, {price:70}).then(() => {
	// 	console.log('更新成功');
	// })

	// 字段筛选 1代表要返回的字段 0代表不要返回的字段
	// bookModel.find().select({ author: 1, }).exec().then(res => {
	// 	console.log(res);
	// });

	// 数据排序 1代表升序 -1代表降序
	// bookModel.find().sort({ price: 1, }).exec().then(res => {
	// 	console.log(res);
	// });

	// 截取返回的数量 跳过几位，然后返回几位
	// bookModel.find().sort({ price: 1, }).skip(4).limit(3).exec().then(res => {
	// 	console.log(res);
	// });

	// 条件控制
	/**
	 * 1. mongodb不能使用>,<,>=,<=,!==,需要使用替代符号
	 * > 使用 $gt
	 * < 使用 $lt
	 * >= 使用 $gte
	 * <= 使用 $lte
	 * !== 使用 $ne
	 * $in 类似于Include
	 * $nin 与$in相反
	 * bookModel.find({price:{$lt:20}}) 价格小于20
	 * 2. 逻辑或使用 $or 逻辑与使用 $and
	 * bookModel.find({$or:[{age:18},{price:{$lt:20}}]})
	 * 3. 可以使用正则匹配
	 */

})
mongoose.connection.on('error', () => {
	console.log('连接失败');
	
})
mongoose.connection.on('close', () => {
	console.log('连接已关闭');
})

// mongoose.disconnect();// 断开连接
```