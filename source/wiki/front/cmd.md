---
title: cmd基本指令
collection:
  profile: wiki
  id: front
permalink: wiki/front/cmd
---
# **一、Mac 终端基础命令**

## **1. 文件和目录操作**

| 命令 | 作用 | 示例 |
| --- | --- | --- |
| `pwd` | 查看当前所在目录 | `pwd` |
| `ls` | 查看当前目录文件 | `ls` |
| `ls -la` | 查看所有文件（包括隐藏文件） | `ls -la` |
| `cd` | 进入目录 | `cd Documents` |
| `cd ..` | 返回上一级目录 | `cd ..` |
| `cd ~` | 返回用户主目录 | `cd ~` |
| `cd /` | 进入根目录 | `cd /` |
| `mkdir` | 创建文件夹 | `mkdir test` |
| `touch` | 创建文件 | `touch index.js` |
| `cp` | 复制文件 | `cp a.txt b.txt` |
| `mv` | 移动或重命名文件 | `mv old.js new.js` |
| `rm` | 删除文件 | `rm a.txt` |
| `rmdir` | 删除空文件夹 | `rmdir test` |
| `open` | 使用 Finder 打开目录 | `open .` |

## **2. 文件查看命令**

| 命令 | 作用 |
| --- | --- |
| `cat 文件名` | 查看文件全部内容 |
| `less 文件名` | 分页查看文件 |
| `head 文件名` | 查看前 10 行 |
| `tail 文件名` | 查看最后 10 行 |
| `tail -f 文件名` | 实时查看日志 |
| `wc -l 文件名` | 统计文件行数 |
| `grep "关键词" 文件名` | 搜索文件内容 |

例如：

```
cat package.json

# 查看日志最后 20 行
tail -n 20 app.log

# 搜索包含 error 的内容
grep "error" app.log

# 实时查看日志
tail -f app.log
```

## **3. 系统相关命令**

| 命令 | 作用 |
| --- | --- |
| `clear` | 清空终端屏幕 |
| `whoami` | 查看当前用户名 |
| `hostname` | 查看电脑主机名 |
| `date` | 查看当前时间 |
| `uptime` | 查看系统运行时间 |
| `top` | 查看进程和 CPU 使用情况 |
| `ps aux` | 查看所有进程 |
| `df -h` | 查看磁盘空间 |
| `du -sh 文件夹` | 查看文件夹大小 |
| `uname -a` | 查看系统信息 |
| `ifconfig` | 查看网络接口信息 |
| `ping` | 测试网络连接 |

## **4. 进程管理命令**

前端开发中经常会遇到端口被占用的问题。

| 命令 | 作用 |
| --- | --- |
| `ps aux` | 查看进程 |
| `kill PID` | 结束指定进程 |
| `kill -9 PID` | 强制结束进程 |
| `lsof -i :3000` | 查看 3000 端口占用 |
| `lsof -i :8080` | 查看 8080 端口占用 |
| `kill -9 $(lsof -ti:3000)` | 结束占用 3000 端口的进程 |

例如，Vue 项目启动时提示 8080 端口被占用：

```
# 1. 查看端口占用
lsof -i :8080

# 2. 找到 PID
# 3. 结束进程
kill -9 PID
```

注意：`kill -9` 会强制结束进程，优先考虑正常结束进程。

# **二、前端开发常用命令**

## **1. Node.js / npm**

| 命令 | 作用 |
| --- | --- |
| `node -v` | 查看 Node 版本 |
| `npm -v` | 查看 npm 版本 |
| `npm install` | 安装项目依赖 |
| `npm install xxx` | 安装指定依赖 |
| `npm uninstall xxx` | 卸载依赖 |
| `npm run dev` | 启动开发环境 |
| `npm run build` | 打包项目 |
| `npm run serve` | 执行 serve 脚本 |
| `npm list` | 查看依赖 |
| `npm cache clean --force` | 清理 npm 缓存 |

## **2. Git 命令**

| 命令 | 作用 |
| --- | --- |
| `git init` | 初始化仓库 |
| `git clone URL` | 克隆项目 |
| `git status` | 查看工作区状态 |
| `git add .` | 添加所有修改 |
| `git commit -m "描述"` | 提交代码 |
| `git pull` | 拉取远程代码 |
| `git push` | 推送代码 |
| `git branch` | 查看分支 |
| `git branch -a` | 查看所有分支 |
| `git checkout 分支名` | 切换分支 |
| `git switch -c 分支名` | 创建并切换分支 |
| `git log` | 查看提交记录 |
| `git stash` | 暂存当前修改 |
| `git stash pop` | 恢复暂存修改 |

# **三、Mac 特有的实用命令**

## **1. 打开应用和文件**

```
# 打开 Finder 当前目录
open .

# 打开 Chrome
open -a "Google Chrome"

# 打开 VS Code 当前项目
code .

# 使用默认应用打开文件
open test.txt
```

## **2. 查看隐藏文件**

```
# 显示隐藏文件
defaults write com.apple.finder AppleShowAllFiles -bool true

# 隐藏隐藏文件
defaults write com.apple.finder AppleShowAllFiles -bool false

# 重启 Finder
killall Finder
```

## **3. 查看环境变量**

```
# 查看所有环境变量
env

# 查看 PATH
echo $PATH

# 查看指定环境变量
echo $JAVA_HOME

# 查看代理环境变量
env | grep -i proxy
```

## **4. 网络相关命令**

```
# 查看公网 IP
curl ipinfo.io

# 测试网站连通性
ping google.com

# 查看 DNS 解析
nslookup google.com

# 查看网络路由
traceroute google.com

# 查看本机 IP
ipconfig getifaddr en0

# 查看端口监听
netstat -an | grep LISTEN
```

# **四、Windows CMD 和 Mac 终端命令对照**

| 功能 | Windows CMD | Mac Terminal |
| --- | --- | --- |
| 查看目录 | `dir` | `ls` |
| 切换目录 | `cd` | `cd` |
| 返回上级 | `cd ..` | `cd ..` |
| 清屏 | `cls` | `clear` |
| 删除文件 | `del` | `rm` |
| 创建文件夹 | `mkdir` | `mkdir` |
| 复制文件 | `copy` | `cp` |
| 移动文件 | `move` | `mv` |
| 查看 IP | `ipconfig` | `ifconfig` |
| 查看进程 | `tasklist` | `ps aux` |
| 结束进程 | `taskkill` | `kill` |
| 查看文件内容 | `type` | `cat` |
| 查找文件 | `where` | `which`（查找命令位置） |

# **五、建议优先记住的 15 个命令**

如果你平时主要做 Vue、React、Node.js 前端开发，先记住这 15 个：

```
pwd                  # 当前目录
ls -la               # 查看所有文件
cd                   # 切换目录
mkdir                # 创建目录
touch                # 创建文件
cp                   # 复制
mv                   # 移动/重命名
rm                   # 删除
cat                  # 查看文件
grep                 # 搜索内容
open .               # 打开 Finder
code .               # VS Code 打开项目
ps aux               # 查看进程
lsof -i :8080        # 查看端口占用
kill -9 PID          # 强制结束进程
```

**一个特别重要的知识点**

Mac 终端支持命令组合和管道操作：

```
# 搜索进程
ps aux | grep node

# 查看当前目录下的 JS 文件
ls -la | grep ".js"

# 查看端口占用
lsof -i :8080 | grep LISTEN
```

`|` 是管道符，可以把前一个命令的输出传递给后一个命令。

**建议下一步学习：** Mac 终端进阶知识，包括 `Shell`、`zsh`、`PATH`、环境变量、SSH、权限管理和 Homebrew。这些是前端工程师日常开发中非常实用的知识。