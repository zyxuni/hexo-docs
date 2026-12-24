---
title: nodejs的命令行
collection:
  profile: wiki
  id: front
permalink: wiki/front/nodejs
---

# npm指令

Node.js 中 `fs.writeFile()` 用于向文件写入数据。如果文件不存在，会自动创建；如果文件已经存在，默认会覆盖原来的内容。

## **1. 基本语法**

```
fs.writeFile(file, data[, options], callback)
```

一共有 4 个参数：

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `file` | String / Buffer / URL | 文件路径 |
| `data` | String / Buffer / TypedArray / DataView | 要写入的数据 |
| `options` | Object / String | 可选配置 |
| `callback` | Function | 写入完成后的回调函数 |

## **2. options 参数详解**

`options` 可以传字符串，也可以传对象。

常用配置：

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `encoding` | `'utf8'` | 文件编码 |
| `mode` | `0o666` | 文件权限（受系统 umask 影响） |
| `flag` | `'w'` | 文件打开模式 |

例如：

```
const fs = require('fs');

fs.writeFile(
  './test.txt',
  'Hello Node.js',
  {
    encoding: 'utf8',
    mode: 0o666,
    flag: 'w'
  },
  (err) => {
    if (err) throw err;
    console.log('写入成功');
  }
);
```

## **3. flag 参数详解（重点）**

`flag` 决定文件如何打开。

| flag | 作用 |
| --- | --- |
| `w` | 写入文件，存在则覆盖，不存在则创建 |
| `w+` | 读写文件，存在则清空，不存在则创建 |
| `a` | 追加写入，不存在则创建 |
| `a+` | 读取和追加写入 |
| `r` | 只读，文件不存在会报错 |
| `r+` | 读写，文件不存在会报错 |
| `wx` | 独占创建写入，文件存在则报错 |
| `ax` | 独占追加写入，文件存在则报错 |

例如：

**覆盖写入：**

```
fs.writeFile('./test.txt', '新内容', (err) => {
  if (err) throw err;
});
```

**追加写入：**

```
fs.writeFile(
  './test.txt',
  '追加的内容',
  { flag: 'a' },
  (err) => {
    if (err) throw err;
  }
);
```

## **5. writeFile 和 appendFile 的区别**

| 方法 | 作用 |
| --- | --- |
| `writeFile()` | 默认覆盖原文件 |
| `appendFile()` | 默认追加到原文件末尾 |
|  |  |

```
// 覆盖
fs.writeFile('./test.txt', 'Hello');

// 追加
fs.appendFile('./test.txt', ' World');
```

**记住三个重点：**

1. `file`：写入哪个文件。
2. `data`：写入什么内容。
3. `options.flag`：决定覆盖还是追加。

其中最常用的就是 `w`（覆盖）和 `a`（追加）。

# **二、文件读取操作**

## **1. readFile() —— 读取文件**

**语法：**

```
fs.readFile(path[, options], callback)
```

| 参数 | 说明 |
| --- | --- |
| `path` | 文件路径 |
| `options` | 可选配置，例如编码 |
| `callback` | 回调函数，参数为 `(err, data)` |

示例：

```
const fs = require('fs');

fs.readFile('./test.txt', 'utf8', (err, data) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(data);
});
```

如果不指定 `utf8`，返回的 `data` 默认是 Buffer 类型。

## **2. readFileSync() —— 同步读取文件**

```
const fs = require('fs');

const data = fs.readFileSync('./test.txt', 'utf8');

console.log(data);
```

特点：代码会等待文件读取完成后再继续执行。

## **3. existsSync() —— 判断文件是否存在**

```
const fs = require('fs');

const result = fs.existsSync('./test.txt');

console.log(result); // true 或 false
```

注意：`existsSync()` 是同步方法。异步代码中也可以使用 `fs.access()` 检查文件是否可访问。

# **三、文件写入操作**

前面已经介绍过 `writeFile()`，这里补充另外几个方法。

## **1. writeFile() —— 写入文件**

```
fs.writeFile('./test.txt', 'Hello Node.js', (err) => {
  if (err) throw err;
  console.log('写入成功');
});
```

默认覆盖原内容。

## **2. appendFile() —— 追加文件内容**

**语法：**

```
fs.appendFile(path, data[, options], callback)
```

示例：

```
fs.appendFile('./test.txt', '\n追加内容', (err) => {
  if (err) throw err;
  console.log('追加成功');
});
```

特点：

- 不会覆盖原有内容。
- 自动在文件末尾追加。
- 如果文件不存在，会自动创建。

## **3. truncate() —— 截断文件**

用于修改文件大小。

```
fs.truncate('./test.txt', 5, (err) => {
  if (err) throw err;
  console.log('截断成功');
});
```

这里的 `5` 表示将文件长度调整为 5 个字节。

如果设置为 `0`，就相当于清空文件内容，但保留文件本身。

# **四、文件删除操作（重点）**

## **1. unlink() —— 删除文件**

**语法：**

```
fs.unlink(path, callback)
```

参数：

| 参数 | 说明 |
| --- | --- |
| `path` | 要删除的文件路径 |
| `callback` | 删除完成后的回调 |

示例：

```
const fs = require('fs');

fs.unlink('./test.txt', (err) => {
  if (err) {
    console.log('删除失败', err);
    return;
  }

  console.log('文件删除成功');
});
```

注意：

- 只能用于删除文件或符号链接。
- 不能直接删除普通文件夹。
- 文件不存在时会报错。

## **2. unlinkSync() —— 同步删除文件**

```
fs.unlinkSync('./test.txt');
```

执行后会立即删除文件，执行失败会抛出异常。

## **3. rm() —— 删除文件或文件夹**

这是一个非常实用的方法，Node.js 较新版本支持。

**语法：**

```
fs.rm(path[, options], callback)
```

常用 options：

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `recursive` | `false` | 是否递归删除目录 |
| `force` | `false` | 不存在时是否忽略错误 |
| `maxRetries` | `0` | 最大重试次数 |
| `retryDelay` | `100` | 重试间隔（毫秒） |

示例：

```
// 删除文件
fs.rm('./test.txt', (err) => {
  if (err) throw err;
});

// 删除整个文件夹及其内部内容
fs.rm('./test', {
  recursive: true,
  force: true
}, (err) => {
  if (err) throw err;
});
```

注意

```
recursive: true
```

会删除整个目录及其子目录内容，使用前务必确认路径。

## **4. rmdir() —— 删除文件夹**

```
fs.rmdir('./test', (err) => {
  if (err) throw err;
});
```

传统上用于删除空文件夹。

较新 Node.js 版本中，递归删除目录推荐使用 `fs.rm()`，不要再使用已弃用的递归 `rmdir()` 用法。

# **五、文件夹操作**

## **1. mkdir() —— 创建文件夹**

**语法：**

```
fs.mkdir(path[, options], callback)
```

options：

| 参数 | 说明 |
| --- | --- |
| `recursive` | 是否递归创建目录 |
| `mode` | 文件夹权限 |

示例：

```
// 创建单个文件夹
fs.mkdir('./test', (err) => {
  if (err) throw err;
});

// 递归创建多级文件夹
fs.mkdir('./a/b/c', {
  recursive: true
}, (err) => {
  if (err) throw err;
});
```

如果 `a`、`b` 不存在，开启 `recursive: true` 后也会自动创建。

## **2. readdir() —— 读取文件夹内容**

**语法：**

```
fs.readdir(path[, options], callback)
```

示例：

```
fs.readdir('./', (err, files) => {
  if (err) throw err;

  console.log(files);
});
```

返回当前文件夹下的文件和目录名称数组。

如果需要判断每一项究竟是文件还是文件夹：

```
fs.readdir('./', {
  withFileTypes: true
}, (err, files) => {
  if (err) throw err;

  files.forEach(file => {
    console.log(file.name);

    if (file.isFile()) {
      console.log('这是文件');
    }

    if (file.isDirectory()) {
      console.log('这是文件夹');
    }
  });
});
```

## **3. rmdir() —— 删除空文件夹**

前面已经介绍过，传统用途就是删除空目录。

```
fs.rmdir('./test', (err) => {
  if (err) throw err;
});
```

## **4. mkdtemp() —— 创建临时文件夹**

```
fs.mkdtemp('/tmp/test-', (err, folder) => {
  if (err) throw err;

  console.log(folder);
});
```

会创建一个带随机后缀的临时目录，并返回目录路径。

# **六、文件复制和重命名**

## **1. copyFile() —— 复制文件**

**语法：**

```
fs.copyFile(src, dest[, mode], callback)
```

| 参数 | 说明 |
| --- | --- |
| `src` | 源文件路径 |
| `dest` | 目标文件路径 |
| `mode` | 可选复制标志 |
| `callback` | 回调函数 |

示例：

```
fs.copyFile('./test.txt', './copy.txt', (err) => {
  if (err) throw err;

  console.log('复制成功');
});
```

默认情况下，如果目标文件已经存在，会覆盖目标文件内容。

## **2. rename() —— 重命名或移动文件**

**语法：**

```
fs.rename(oldPath, newPath, callback)
```

示例：

```
// 重命名文件
fs.rename('./old.txt', './new.txt', (err) => {
  if (err) throw err;
});

// 移动文件
fs.rename('./test.txt', './folder/test.txt', (err) => {
  if (err) throw err;
});
```

注意：跨文件系统移动可能失败，这种情况可以使用复制后删除的方式处理。

# **七、文件信息操作**

## **1. stat() —— 获取文件或文件夹信息**

**语法：**

```
fs.stat(path, callback)
```

示例：

```
fs.stat('./test.txt', (err, stats) => {
  if (err) throw err;

  console.log(stats.size);       // 文件大小（字节）
  console.log(stats.birthtime);  // 创建时间
  console.log(stats.mtime);      // 最后修改时间
  console.log(stats.isFile());   // 是否是文件
  console.log(stats.isDirectory()); // 是否是文件夹
});
```

常用属性和方法：

| 属性 / 方法 | 作用 |
| --- | --- |
| `stats.size` | 文件大小 |
| `stats.birthtime` | 创建时间 |
| `stats.mtime` | 最后修改时间 |
| `stats.atime` | 最后访问时间 |
| `stats.ctime` | 状态变更时间 |
| `stats.isFile()` | 判断是否为文件 |
| `stats.isDirectory()` | 判断是否为文件夹 |
| `stats.isSymbolicLink()` | 判断是否为符号链接（使用 lstat 时） |

## **2. access() —— 检查文件是否可访问**

```
fs.access('./test.txt', fs.constants.F_OK, (err) => {
  if (err) {
    console.log('文件不存在或不可访问');
    return;
  }

  console.log('文件可以访问');
});
```

常见权限：

| 常量 | 作用 |
| --- | --- |
| `F_OK` | 检查文件是否存在 |
| `R_OK` | 检查是否可读 |
| `W_OK` | 检查是否可写 |
| `X_OK` | 检查是否可执行 |

注意：`access()` 只能检查当时的状态，不能保证后续操作一定成功。实际读写时仍然要处理异常。

## **3. chmod() —— 修改文件权限**

```
fs.chmod('./test.txt', 0o755, (err) => {
  if (err) throw err;

  console.log('权限修改成功');
});
```

常见权限：

| 权限 | 含义 |
| --- | --- |
| `0o777` | 所有人可读、写、执行 |
| `0o755` | 所有人可读和执行，所有者可写 |
| `0o644` | 所有人可读，所有者可写 |

## **4. chown() —— 修改文件所有者**

```
fs.chown('./test.txt', uid, gid, (err) => {
  if (err) throw err;
});
```

- `uid`：用户 ID。
- `gid`：用户组 ID。

主要用于 Linux、macOS 等系统的权限管理，普通前端开发中不太常用。

# **八、底层文件操作**

这部分属于稍微进阶的内容。

## **1. open() —— 打开文件**

```
fs.open('./test.txt', 'r', (err, fd) => {
  if (err) throw err;

  console.log('文件描述符：', fd);

  fs.close(fd, (err) => {
    if (err) throw err;
  });
});
```

参数：

| 参数 | 说明 |
| --- | --- |
| `path` | 文件路径 |
| `flags` | 打开方式，例如 `r`、`w`、`a` |
| `mode` | 可选权限 |
| `callback` | 回调，第二个参数是文件描述符 fd |

## **2. close() —— 关闭文件**

```
fs.open('./test.txt', 'r', (err, fd) => {
  if (err) throw err;

  fs.close(fd, (err) => {
    if (err) throw err;

    console.log('文件关闭成功');
  });
});
```

文件描述符是操作系统分配给打开文件的标识符。

## **3. read() —— 从文件描述符读取数据**

```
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
| `fd` | 文件描述符 |
| `buffer` | 存储读取数据的 Buffer |
| `offset` | 从 Buffer 的哪个位置开始写入 |
| `length` | 读取多少字节 |
| `position` | 从文件的哪个位置开始读取 |
| `callback` | 回调，包含读取错误和实际读取字节数 |

## **4. write() —— 向文件描述符写入数据**

```
fs.open('./test.txt', 'w', (err, fd) => {
  if (err) throw err;

  const buffer = Buffer.from('Hello Node.js');

  fs.write(fd, buffer, 0, buffer.length, 0, (err, written) => {
    if (err) throw err;

    console.log('写入字节数：', written);

    fs.close(fd, () => {});
  });
});
```

和 `writeFile()` 的区别：

- `writeFile()`：直接传文件路径和内容，适合普通文件写入。
- `write()`：通过文件描述符操作，可以控制读取、写入的位置和字节数，适合更底层的文件处理。

# **九、fs 常用方法总汇**

这一张表可以作为日常开发速查表。

| 分类 | 方法 | 作用 |
| --- | --- | --- |
| 读取 | `readFile()` | 读取文件 |
| 读取 | `readFileSync()` | 同步读取文件 |
| 写入 | `writeFile()` | 写入文件，默认覆盖 |
| 写入 | `appendFile()` | 追加文件内容 |
| 写入 | `truncate()` | 截断文件 |
| 删除 | `unlink()` | 删除文件 |
| 删除 | `rm()` | 删除文件或文件夹 |
| 删除 | `rmdir()` | 删除空文件夹 |
| 文件夹 | `mkdir()` | 创建文件夹 |
| 文件夹 | `readdir()` | 读取文件夹内容 |
| 文件夹 | `mkdtemp()` | 创建临时文件夹 |
| 复制 | `copyFile()` | 复制文件 |
| 重命名 | `rename()` | 重命名或移动文件 |
| 信息 | `stat()` | 获取文件信息 |
| 信息 | `lstat()` | 获取文件自身信息，不跟随符号链接 |
| 信息 | `access()` | 检查文件可访问性 |
| 权限 | `chmod()` | 修改文件权限 |
| 权限 | `chown()` | 修改文件所有者 |
| 底层 | `open()` | 打开文件 |
| 底层 | `close()` | 关闭文件 |
| 底层 | `read()` | 读取文件描述符 |
| 底层 | `write()` | 写入文件描述符 |

# **十、Promise 版本的 fs（实际开发推荐）**

前面介绍的主要是回调版本。实际上，Node.js 提供了 `fs/promises`，可以直接使用 `async/await`。

下面把常用操作放在一起：

```
const fs = require('node:fs/promises');

async function main() {
  try {
    // 1. 创建文件夹
    await fs.mkdir('./test', { recursive: true });

    // 2. 创建并写入文件
    await fs.writeFile('./test/demo.txt', 'Hello Node.js');

    // 3. 读取文件
    const data = await fs.readFile('./test/demo.txt', 'utf8');
    console.log(data);

    // 4. 追加内容
    await fs.appendFile('./test/demo.txt', '\n追加内容');

    // 5. 复制文件
    await fs.copyFile('./test/demo.txt', './test/copy.txt');

    // 6. 重命名文件
    await fs.rename('./test/copy.txt', './test/new.txt');

    // 7. 获取文件信息
    const stats = await fs.stat('./test/demo.txt');
    console.log(stats.size);

    // 8. 读取文件夹
    const files = await fs.readdir('./test');
    console.log(files);

    // 9. 删除文件
    await fs.unlink('./test/new.txt');

    // 10. 删除整个文件夹
    await fs.rm('./test', {
      recursive: true,
      force: true
    });

    console.log('所有操作完成');

  } catch (err) {
    console.error('操作失败：', err);
  }
}

main();
```

# **十一、建议重点掌握的知识**

如果你是从前端转向 Node.js 开发，建议按照这个顺序学习：

## **fs 学习路线**

1. **第一阶段：基础文件操作**

   `readFile`、`writeFile`、`appendFile`、`unlink`

   优先掌握

2. **第二阶段：目录操作**

   `mkdir`、`readdir`、`rmdir`、`rm`

   优先掌握

3. **第三阶段：文件管理**

   `copyFile`、`rename`、`stat`、`access`

   日常常用

4. **第四阶段：异步编程**

   `fs/promises`、Promise、async/await

   重点掌握

5. **第五阶段：底层文件操作**

   `open`、`close`、`read`、`write`、Buffer、Stream

   进阶学习


**还有一个非常重要的知识点：**

`readFile()` 和 `writeFile()` 是一次性读取和写入整个文件，如果处理特别大的文件，建议学习 `fs.createReadStream()` 和 `fs.createWriteStream()`。

它们可以分块读取和写入，不需要一次性将整个文件加载到内存中。这也是后续学习 Node.js 文件上传、下载、日志处理时非常重要的知识。