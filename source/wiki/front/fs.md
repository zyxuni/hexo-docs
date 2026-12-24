---
title: fs 基本命令
collection:
  profile: wiki
  id: front
permalink: wiki/front/
---

# fs 常用方法汇总

将前面介绍的方法按照功能分类整理如下：

| 分类 | 方法 | 作用 |
| --- | --- | --- |
| 文件读取 | readFile() | 异步读取文件 |
| 文件读取 | readFileSync() | 同步读取文件 |
| 文件读取 | open() | 打开文件 |
| 文件写入 | writeFile() | 写入文件，默认覆盖 |
| 文件写入 | appendFile() | 追加文件内容 |
| 文件写入 | truncate() | 截断文件 |
| 文件删除 | unlink() | 删除文件 |
| 文件删除 | rm() | 删除文件或文件夹 |
| 文件夹操作 | mkdir() | 创建文件夹 |
| 文件夹操作 | readdir() | 读取文件夹内容 |
| 文件夹操作 | rmdir() | 删除空文件夹 |
| 文件夹操作 | mkdtemp() | 创建临时文件夹 |
| 文件复制 | copyFile() | 复制文件 |
| 文件移动 | rename() | 重命名或移动文件 |
| 文件信息 | stat() | 获取文件信息 |
| 文件信息 | lstat() | 获取文件自身信息 |
| 文件信息 | access() | 检查文件访问权限 |
| 权限操作 | chmod() | 修改文件权限 |
| 权限操作 | chown() | 修改文件所有者 |
| 底层操作 | read() | 读取文件描述符 |
| 底层操作 | write() | 写入文件描述符 |
| 底层操作 | close() | 关闭文件描述符 |
| 流式操作 | createReadStream() | 创建可读流 |
| 流式操作 | createWriteStream() | 创建可写流 |

---

# fs 实际开发中推荐的使用方式

| 使用场景 | 推荐方法 |
| --- | --- |
| 读取普通文本文件 | readFile() |
| 写入普通文件 | writeFile() |
| 追加日志内容 | appendFile() |
| 删除文件 | unlink() |
| 删除整个目录 | rm() |
| 创建目录 | mkdir() |
| 遍历目录 | readdir() |
| 复制普通文件 | copyFile() |
| 获取文件属性 | stat() |
| 大文件读取 | createReadStream() |
| 大文件写入 | createWriteStream() |
| 文件流复制 | pipeline() |

# readFile与readFileSync

**异步读取文件**

```css
fs.readFile(path[, options], callback)
```

**同步读取文件**

```jsx
fs.readFileSync(path[, options])容
```

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| path | String / Buffer / URL | 文件路径 |
| options | Object / String | 可选，编码等配置 |
| callback | Function | 回调函数，参数为 (err, data) |

**异步读取文件：**

```css
// 异步读取文件
fs.readFile('./1.txt',(err, data) => {
	if (err) {
		console.log('读取失败'+err);
		return;
	}
	console.log(data.toString()); //  <Buffer 66 67 68 66 64 6a 6b 67 68 66 64 6a 20 0a e6 a2 b5 e8 92 82 e5 86 88 e6 8a a4 e9 a2 9d e5 92 8c e5 9b bd e9 99 85 e6 b3 95 e5 a4 a7 e8 82 a1 e4 b8 9c ... 70 more bytes>
	console.log(data.toString()); // 文件内容
	
});
fs.readFile('./1.txt','utf-8',(err, data) => {
	if (err) {
		console.log('读取失败'+err);
		return;
	}
	console.log(data); // 文件内容
	
});
```

**同步读取文件**

```css
// 同步读取文件
const data = fs.readFileSync('./1.txt','utf-8');
console.log(data); // 文件内容
```

# writeFile与writeFileSync

**异步写入：**

```
fs.writeFile(file, data[, options], callback)
```

**参数说明：**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| file | String / Buffer / URL | 文件路径 |
| data | String / Buffer / TypedArray / DataView | 写入的数据 |
| options | Object / String | 可选配置 |
| callback | Function | 写入完成后的回调 |

**options 常用配置：**

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| encoding | utf8 | 文件编码 |
| mode | 0o666 | 文件权限，受系统 umask 影响 |
| flag | w | 文件打开方式 |

**flag配置：**

`flag` 用于控制文件的打开方式。

| flag | 作用 |
| --- | --- |
| w | 写入文件，存在则覆盖，不存在则创建 |
| w+ | 读写文件，存在则清空，不存在则创建 |
| a | 追加写入，不存在则创建 |
| a+ | 读取和追加写入 |
| r | 只读，文件不存在会报错 |
| r+ | 读写，文件不存在会报错 |
| wx | 独占创建写入，文件存在则报错 |
| ax | 独占追加写入，文件存在则报错 |

最常用的是：

- `w`：覆盖写入。
- `a`：追加写入。
- 异步写入

```css
// 异步写入
// 写入文件
fs.writeFile('./2.txt', '一行白鹭上青天\r\n美丽的都是咖啡嘎好的手机壳规范化热UI', (err, res) => {
	if (err) {
		console.log('写入失败');
		return;	
	}
	console.log('写入成功');
})

// 追加写入
fs.writeFile('./2.txt', '一行白鹭上青天\r\n美丽的都是咖啡嘎好的手机壳规范化热UI', {
	flag:'a'
},(err, res) => {
	if (err) {
		console.log('写入失败');
		return;	
	}
	console.log('写入成功');
})
```

# appendFile

在文件末尾追加内容

```css
fs.appendFile(path, data[, options], callback)
```

**options 参数详解**

| 参数 | 类型 | 默认值 | 作用 |
| --- | --- | --- | --- |
| `encoding` | String / null | `'utf8'` | 指定文件编码 |
| `mode` | Integer | `0o666` | 文件创建时的权限 |
| `flag` | String | `'a'` | 指定文件打开方式 |
| `flush` | Boolean | `false` | 写入后关闭文件前是否执行同步刷新 |

**mode值：**

| 权限 | 含义 |
| --- | --- |
| `0o777` | 所有人可读、写、执行 |
| `0o755` | 所有者可读、写、执行，其他人可读、执行 |
| `0o644` | 所有者可读、写，其他人只读 |

**flag配置：**

| flag | 作用 |
| --- | --- |
| `a` | 追加写入，不存在则创建，默认 |
| `ax` | 独占追加创建，文件存在则报错 |
| `a+` | 读取和追加写入 |
| `w` | 覆盖写入，不存在则创建 |
| `wx` | 独占创建写入 |
| `r` | 只读，文件不存在则报错 |
| `r+` | 读写，文件不存在则报错 |

# truncate截断文件

truncate() —— 截断文件

`truncate()` 用于修改文件大小。

**语法：**

```
fs.truncate(path[, len], callback)
```

**示例：**

```
const fs = require('fs');

// 将文件长度调整为 5 个字节
fs.truncate('./test.txt', 5, (err) => {
  if (err) throw err;

  console.log('截断成功');
});
```

如果长度设置为 0，就相当于清空文件内容，但不会删除文件本身。

# unlink与unlinkSync删除文件

**同步删除：**

```
fs.unlink(path, callback)
```

**示例：**

```
const fs = require('node:fs');

fs.unlink('./test.txt', (err) => {
  if (err) {
    console.log('删除失败：', err);
    return;
  }

  console.log('文件删除成功');
});
```

特点：

- 用于删除文件或符号链接。
- 不能直接删除普通文件夹。
- 文件不存在时会报错。

# rm删除文件/文件夹

`rm()` 是比较通用的删除方法，可以删除文件，也可以递归删除文件夹。

**语法：**

```
fs.rm(path[, options], callback)
```

**options 常用配置：**

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| recursive | false | 是否递归删除目录 |
| force | false | 文件不存在时是否忽略错误 |
| maxRetries | 0 | 最大重试次数 |
| retryDelay | 100 | 重试间隔，单位毫秒 |

**删除文件：**

```
fs.rm('./test.txt', (err) => {
  if (err) throw err;

  console.log('删除成功');
});
```

**删除文件夹及其内部所有内容：**

```
fs.rm('./test', {
  recursive: true,
  force: true
}, (err) => {
  if (err) throw err;

  console.log('文件夹删除成功');
});
```

注意：

递归删除具有破坏性，使用前一定要确认路径。

# rmdir删除空文件夹

```
fs.rmdir('./test', (err) => {
  if (err) throw err;

  console.log('文件夹删除成功');
});
```

`rmdir()` 传统上用于删除空文件夹。Node.js 已弃用其递归删除用法，删除非空目录推荐使用 `rm()`。

# mkdir创建文件夹

`mkdir()` 用于创建文件夹。

**语法：**

```
fs.mkdir(path[, options], callback)
```

**options 常用配置：**

| 参数 | 说明 |
| --- | --- |
| recursive | 是否递归创建多级目录 |
| mode | 文件夹权限 |

**创建单个文件夹：**

```
const fs = require('fs');

fs.mkdir('./test', (err) => {
  if (err) throw err;

  console.log('创建成功');
});
```

**递归创建多级文件夹：**

```
fs.mkdir('./a/b/c', {
  recursive: true
}, (err) => {
  if (err) throw err;

  console.log('多级目录创建成功');
});
```

如果 a、b 文件夹不存在，开启 `recursive: true` 后也会自动创建。

# readdir读取文件夹内容

`readdir()` 用于读取指定文件夹中的文件和子目录。

**语法：**

```
fs.readdir(path[, options], callback)
```

**示例：**

```
const fs = require('fs');

fs.readdir('./', (err, files) => {
  if (err) throw err;

  console.log(files);
});
```

返回当前目录下的文件和文件夹名称数组。

**区分文件和文件夹：**

可以通过 `withFileTypes: true` 获取 Dirent 对象。

```
fs.readdir('./', {
	withFileTypes: true,
	recursive:true // 不加这个递归的文件获取不到
}, (err, files) => {
  if (err) throw err;

  files.forEach(file => {
    console.log(file);

    if (file.isFile()) {
      console.log('这是文件');
    }

    if (file.isDirectory()) {
      console.log('这是文件夹');
    }
  });
});
/**
	 * Dirent {
		name: 'helloWorld.js',
		parentPath: './',
		path: './',
		[Symbol(type)]: 1
	}
	Dirent {
		name: 'write.js',
		parentPath: './',
		path: './',
		[Symbol(type)]: 1
	}
	 */
```

常用方法：

| 方法 | 作用 |
| --- | --- |
| isFile() | 判断是否为文件 |
| isDirectory() | 判断是否为文件夹 |
| isSymbolicLink() | 判断是否为符号链接 |

# mkdtemp创建临时文件夹

`mkdtemp()` 用于创建一个带有随机后缀的临时文件夹。

```
const fs = require('fs');

fs.mkdtemp('/tmp/test-', (err, folder) => {
  if (err) throw err;

  console.log('临时文件夹路径：', folder);
});
```

# stat查看文件信息

```
fs.stat(path, callback)
```

```
const fs = require('fs');

fs.stat('./test.txt', (err, stats) => {
  if (err) throw err;

  console.log('文件大小：', stats.size);
  console.log('创建时间：', stats.birthtime);
  console.log('最后修改时间：', stats.mtime);

  console.log('是否为文件：', stats.isFile());
  console.log('是否为文件夹：', stats.isDirectory());
});
```

常用属性和方法：

| 属性 / 方法 | 作用 |
| --- | --- |
| size | 文件大小，单位字节 |
| birthtime | 创建时间 |
| mtime | 最后修改时间 |
| atime | 最后访问时间 |
| ctime | 状态变更时间 |
| isFile() | 判断是否为文件 |
| isDirectory() | 判断是否为文件夹 |
| isSymbolicLink() | 判断是否为符号链接 |

`lstat()` 和 `stat()` 类似，区别在于：

- `stat()` 会跟随符号链接，获取链接目标的信息。
- `lstat()` 不会跟随符号链接，获取符号链接自身的信息。

```
fs.lstat('./test.txt', (err, stats) => {
  if (err) throw err;

  console.log(stats.isSymbolicLink());
});
```

# rename重命名/移动文件

`rename()` 不仅可以重命名文件，还可以将文件移动到其他目录。

**语法：**

```
fs.rename(oldPath, newPath, callback)
```

**重命名文件：**

```
const fs = require('fs');

fs.rename('./old.txt', './new.txt', (err) => {
  if (err) throw err;

  console.log('重命名成功');
});
```

**移动文件：**

```
fs.rename('./test.txt', './folder/test.txt', (err) => {
  if (err) throw err;

  console.log('移动成功');
});
```

注意：目标目录必须提前存在。跨文件系统移动可能失败，可以使用复制后删除的方式处理。

# copyFile复制文件

`copyFile()` 用于将一个文件复制到另一个位置。

**语法：**

```
fs.copyFile(src, dest[, mode], callback)
```

**参数说明：**

| 参数 | 说明 |
| --- | --- |
| src | 源文件路径 |
| dest | 目标文件路径 |
| mode | 可选复制标志 |
| callback | 复制完成后的回调 |

**示例：**

```
const fs = require('fs');

fs.copyFile('./test.txt', './copy.txt', (err) => {
  if (err) throw err;

  console.log('复制成功');
});
```

默认情况下，如果目标文件已经存在，会覆盖目标文件内容。

# access检查文件是否存在以及权限

`access()` 用于检查文件是否存在，以及当前进程是否具有指定访问权限。

**语法：**

```
fs.access(path[, mode], callback)
```

常用权限：

| 常量 | 作用 |  |
| --- | --- | --- |
| F_OK | 检查文件是否存在 |  |
| R_OK | 检查是否可读 |  |
| W_OK | 检查是否可写 |  |
| X_OK | 检查是否可执行 |  |

**示例：**

```
const fs = require('fs');

fs.access('./test.txt', fs.constants.F_OK, (err) => {
  if (err) {
    console.log('文件不存在或不可访问');
    return;
  }

  console.log('文件可以访问');
});
```

注意：`access()` 只能检查当前时刻的状态，不应该依赖它来保证后续读写一定成功。实际操作仍然需要处理异常。

# chmod修改文件权限

```
fs.chmod('./test.txt', 0o755, (err) => {
  if (err) throw err;

  console.log('权限修改成功');
});
```

常见权限：

| 权限 | 说明 |
| --- | --- |
| 0o777 | 所有人可读、写、执行 |
| 0o755 | 所有人可读和执行，所有者可写 |
| 0o644 | 所有人可读，所有者可写 |

# chown修改文件所有者

```
fs.chown('./test.txt', uid, gid, (err) => {
  if (err) throw err;

  console.log('所有者修改成功');
});
```

参数：

- uid：用户 ID。
- gid：用户组 ID。

主要用于 Linux、macOS 等系统的文件权限管理。

# open打开文件

`open()` 用于打开文件，成功后返回文件描述符 fd。

**语法：**

```
fs.open(path, flags[, mode], callback)
```

示例：

```
const fs = require('fs');

fs.open('./test.txt', 'r', (err, fd) => {
  if (err) throw err;

  console.log('文件描述符：', fd);

  fs.close(fd, (err) => {
    if (err) throw err;

    console.log('文件关闭成功');
  });
});
```

常见 flags：

| flag | 说明 |
| --- | --- |
| r | 只读 |
| r+ | 读写 |
| w | 写入，存在则清空 |
| w+ | 读写，存在则清空 |
| a | 追加写入 |
| a+ | 读取和追加写入 |

# close关闭文件

```
fs.close(fd, (err) => {
  if (err) throw err;

  console.log('关闭成功');
});
```

文件描述符是操作系统分配给打开文件的标识符。

# read 从文件描述符读取数据

```
const fs = require('fs');

fs.open('./test.txt', 'r', (err, fd) => {
  if (err) throw err;

  const buffer = Buffer.alloc(1024);

  fs.read(fd, buffer, 0, 1024, 0, (err, bytesRead) => {
    if (err) throw err;

    console.log(buffer.toString('utf8', 0, bytesRead));

    fs.close(fd, () => {});
  });
});
```

参数：

```
fs.read(fd, buffer, offset, length, position, callback)
```

| 参数 | 说明 |
| --- | --- |
| fd | 文件描述符 |
| buffer | 用于存储读取数据的 Buffer |
| offset | 从 Buffer 的哪个位置开始写入 |
| length | 读取多少字节 |
| position | 从文件的哪个位置开始读取 |
| callback | 回调函数 |

# write向文件描述符写入数据

**1.写入Buffer**

```css
fs.write(fd, buffer, offset, length, position, callback);
```

参数说明：

| 参数 | 含义 |
| --- | --- |
| `fd` | 文件描述符，由 `fs.open()` 获取 |
| `buffer` | 要写入的 Buffer 数据 |
| `offset` | 从 Buffer 的哪个字节开始读取数据 |
| `length` | 写入多少个字节 |
| `position` | 从文件的哪个字节位置开始写入，`null` 表示使用当前文件位置 |
| `callback` | 回调函数 |

回调函数：

```
(err, bytesWritten, buffer) => {}
```

- `err`：错误信息。
- `bytesWritten`：实际写入的字节数。
- `buffer`：传入的 Buffer。

```
const fs = require('fs');

fs.open('./test.txt', 'w', (err, fd) => {
  if (err) throw err;

  const buffer = Buffer.from('Hello Node.js');

  fs.write(fd, buffer, 0, buffer.length, 0, (err, written) => {
    if (err) throw err;

    console.log('实际写入字节数：', written);

    fs.close(fd, () => {});
  });
});
```

**2.直接写入字符串**

```css
fs.write(fd, string, position, encoding, callback);
```

注意：`write()` 不保证一次就写入全部数据。如果需要确保全部写入，需要根据实际写入字节数继续处理。

参数说明：

| 参数 | 含义 |
| --- | --- |
| `fd` | 文件描述符 |
| `string` | 要写入的字符串 |
| `position` | 文件写入位置，`null` 表示当前文件位置 |
| `encoding` | 字符编码，默认 `utf8` |
| `callback` | 回调函数 |

示例：

```
fs.open('./test.txt', 'w', (err, fd) => {
  if (err) throw err;

  fs.write(fd, '你好 Node.js', 0, 'utf8', (err, bytesWritten) => {
    if (err) throw err;

    console.log('实际写入字节数：', bytesWritten);

    fs.close(fd, () => {});
  });
});
```

注意：`bytesWritten` 表示字节数，不是字符串字符数。

# Stream 流式文件

## 1. createReadStream() —— 创建可读流

**语法：**

```
fs.createReadStream(path[, options])
```

**常用 options 参数：**

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| flags | r | 文件打开方式 |
| encoding | null | 数据编码，默认返回 Buffer |
| fd | null | 文件描述符 |
| mode | 0o666 | 文件权限 |
| autoClose | true | 读取结束或出错后是否自动关闭文件描述符 |
| start | 0 | 从文件哪个字节开始读取 |
| end | - | 读取结束位置，包含该字节 |
| highWaterMark | 64KB | 内部缓冲区的建议大小 |

**基本示例：**

```
const fs = require('fs');

// 创建可读流
const readStream = fs.createReadStream('./test.txt');

// 监听 data 事件，读取数据块
readStream.on('data', (chunk) => {
  console.log('读取到的数据：', chunk.toString());
});

// 监听 end 事件，读取完成
readStream.on('end', () => {
  console.log('文件读取完成');
});

// 监听 error 事件
readStream.on('error', (err) => {
  console.log('读取失败：', err);
});
```

这里有几个重要概念：

- `data`：当有数据块可供读取时触发。
- `end`：所有数据读取完成后触发。
- `error`：读取过程中发生错误时触发。
- `chunk`：每次读取到的数据块，默认是 Buffer。

**指定编码：**

```
const readStream = fs.createReadStream('./test.txt', {
  encoding: 'utf8'
});

readStream.on('data', (chunk) => {
  console.log(chunk);
});
```

设置 `encoding: 'utf8'` 后，每次获取的数据块就是字符串，而不是 Buffer。

**指定读取范围：**

```
const readStream = fs.createReadStream('./test.txt', {
  start: 0,
  end: 9
});

readStream.on('data', (chunk) => {
  console.log(chunk.toString());
});
```

这里表示读取文件从第 0 个字节到第 9 个字节的数据，一共 10 个字节。

注意：`start` 和 `end` 都是字节位置，并且 `end` 是包含在内的。

## 2. createWriteStream() —— 创建可写流

`createWriteStream()` 用于创建文件可写流，可以持续向文件中写入数据。

**语法：**

```
fs.createWriteStream(path[, options])
```

**常用 options 参数：**

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| flags | w | 文件打开方式，默认覆盖写入 |
| encoding | utf8 | 写入编码 |
| mode | 0o666 | 文件权限 |
| autoClose | true | 写入结束或出错后是否自动关闭文件描述符 |
| start | - | 指定写入起始字节位置 |
| highWaterMark | 16KB | 内部缓冲区的建议大小 |

**基本示例：**

```
const fs = require('fs');

// 创建可写流
const writeStream = fs.createWriteStream('./test.txt');

// 写入数据
writeStream.write('Hello Node.js\n');
writeStream.write('Hello JavaScript\n');
writeStream.write('Hello World\n');

// 结束写入
writeStream.end();

// 监听写入完成
writeStream.on('finish', () => {
  console.log('文件写入完成');
});

// 监听错误
writeStream.on('error', (err) => {
  console.log('写入失败：', err);
});
```

注意：

- `write()`：向可写流中写入数据。
- `end()`：结束写入，表示不会再写入新的数据。
- `finish`：所有数据都已经写入底层系统后触发。
- `error`：写入过程中发生错误时触发。

## 3. pipe() —— 管道操作

`pipe()` 可以将一个可读流的数据直接传递给可写流。

例如：将一个文件复制到另一个文件。

```
const fs = require('fs');

// 创建可读流
const readStream = fs.createReadStream('./source.txt');

// 创建可写流
const writeStream = fs.createWriteStream('./target.txt');

// 管道传输
readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('文件复制完成');
});

readStream.on('error', (err) => {
  console.log('读取失败：', err);
});

writeStream.on('error', (err) => {
  console.log('写入失败：', err);
});
```

`pipe()` 的主要作用：

1. 自动将可读流的数据传递给可写流。
2. 不需要手动监听 data 事件并调用 write()。
3. 可以处理数据流的背压（Backpressure），避免写入速度跟不上读取速度时无限制堆积数据。

## 4. pipeline() —— 管道处理（推荐）

`pipeline()` 和 `pipe()` 类似，但它可以更好地处理流之间的错误和结束过程。

推荐使用 Promise 版本：

```
const fs = require('fs');
const { pipeline } = require('stream/promises');

async function copyFile() {
  try {
    await pipeline(
      fs.createReadStream('./source.txt'),
      fs.createWriteStream('./target.txt')
    );

    console.log('复制完成');
  } catch (err) {
    console.log('复制失败：', err);
  }
}

copyFile();
```

如果涉及多个流的组合，`pipeline()` 通常是更推荐的选择。

## 5.大文件复制案例

使用 `readFile()` 和 `writeFile()` 复制文件：

```
const fs = require('node:fs');

fs.readFile('./source.txt', (err, data) => {
  if (err) throw err;

  fs.writeFile('./target.txt', data, (err) => {
    if (err) throw err;

    console.log('复制完成');
  });
});
```

**这种方式会将整个文件读取到内存中。**

使用 Stream 复制文件：

```
const fs = require('fs');
const { pipeline } = require('stream/promises');

async function copy() {
  try {
    await pipeline(
      fs.createReadStream('./source.txt'),
      fs.createWriteStream('./target.txt')
    );

    console.log('复制完成');
  } catch (err) {
    console.error(err);
  }
}

copy();
```

Stream 会分块处理数据，不需要一次性将整个文件加载到内存中，更适合大文件操作。