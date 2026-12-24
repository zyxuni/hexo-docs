---
title: 图解HTTP
collection:
  profile: wiki
  id: front
permalink: wiki/front/http-detail
---
# 万维网

设计概念：借助多文档之间相互关联形成的超文本，连成可相互参阅的WWW(World Wide Web,万维网)。

# 3项WWW构建技术

- 把SGML（Standard Generalized Markup Language，标准通用标记语言）作为页面的文本标记语言的HTML(HyperText Markup Language，超文本标记语言)；
- 作为文档传递协议的HTTP(HyperText Transfer Protocol,超文本传输协议)；
- 指定文档所在地址的URL(Uniform Resource Locator,统一资源定位符)；

# Web成长的时代

- 1990年11月，CERN(欧洲核子研究组织)成功研发了世界上第一台Web浏览器和Web服务器。两年后，1992年9月，日本第一个网站的主页上线了。
- 1990年，大家针对HTML1.0的草案进行了讨论，因为HTML1.0中存在多处模糊不清的部分，草案被直接废弃了。
- 1993年1月，现代浏览器的祖先NCSA(National Center for Supercomputer Applications,美国国家超级计算机应用中心)研发的Mosaic问世了，它以in-line(内联)等形式显示HTML的图像，在图像的出色表象，使它迅速在世界范围内流行开来。
- 同年秋天，Mosaic的Windows版本和Macintosh版问世。使用CGI技术的CSNA Web服务器、NCSA HTTPd1.0也差不多是这个时期出现的。
- 1994年12月网景通信公司发布了Netscape Navigator 1.0。1995年微软公司发了Internet Explorer 1.0 和 2.0。
- 紧随其后的是现在已经成为Web服务器标准之一的Apache。当时他以Apache 0.2版本出现在世人面前。而HTML也发布了2.0版本。
- 1995年起，微软公司和网景通信公司爆发的浏览器大战愈演愈烈，2000前后，这场浏览器战争随着网景通信公司的衰败，但就在2004年，Mozilla基金会发布了Firefox浏览器，第二次浏览器大战随即爆发。

# HTTP

- HTTP于1990问世，但是并没有作为正式的标准被确立。这时的HTTP其实已经含有HTTP/1.0之前版本的意思，所以被称为HTTP/0.9。
- HTTP正式作为标准被公布是在1996年5月，版本被命名为HTTP/1.0，并记载于RFC1945.
- 1997年1月公布的HTTP/1.1是目前主流的HTTP协议版本，当初的标准是RFC2068，之后发布的修订版本2626就是当前的最新版本。

# 网络基础TCP/IP

通常使用的网络（包括互联网）是在TCP/IP协议族的基础上运作的。而HTTP属于它内部的一个子集。TCP/IP是互联网相关的各类协议族的总称。

## TCP/IP的分组管理

TCP/IP协议族里重要的一点就是分组。TCP/IP协议族按层次分别为以下4层：应用层、传输层、网络层、链路层。

分组的优点：如果互联网只有一个协议统筹，某个地方需要改变设计时，就必须要把所有部分整体替换掉，而分层之后只需要 把变动的层替换掉即可。把各层之间的接口部分规划好之后，每个层次内部的设计就可以自由变动了。

### 应用层

应用层决定了向用户提供应用服务时通信的活动。

TCP/IP协议族内预存了各类通用的应用服务。比如FTP(File Transfer Protocol,文件传输协议)和DNS(Domain Name System，域名系统)服务就是其中两类。

HTTP协议也处于该层。

### 传输层

传输层对上层应用层，提供处于网络连接中的两台计算机之间的数据传输。

在传输层有两个性质不同的协议：TCP(Transmission Control Protocol,传输控制协议)和UDP(User Data Protocol，用户数据报协议)。

### 网络层（又名网络互联层）

网络层用于处理在网络上流动的数据包。数据包时网络传输的最小数据单位。该层规定了痛过怎样的路径（所谓的传输路线）到达对方计算机，并把数据包传送给对方。

### 链路层（又名数据链路层，网络接口层）

用来处理连接网络的硬件部分，包括控制操作系统、硬件的设备驱动、NIC(Network Interface Card，网络适配器，即网卡)，及光纤等物理可见部分（还包括连接器等一切传输媒介）。硬件上的范畴均在链路层的作用范围内。

## TCP/IP通信传输流

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/TCP-IP%E9%80%9A%E4%BF%A1%E4%BC%A0%E8%BE%93%E6%B5%81%E7%A8%8B.jpg?Expires=1792481935&OSSAccessKeyId=TMP.3Ky6ZDDBkgifz8bBz6oEGLQBK5WwxMQBM7z4zBFs4emATVyPfJqZzfxTMEPBoDM3ByNLUGRSLx8YdNp9Z87CgfyxGeA7bi&Signature=kTc8%2Ba%2Fmh6iU%2BkzUC4T%2FYYaTJOg%3D)

利用TCP/IP协议族进行网络通信时，会通过分层顺序与对方进行通信。发送端从应用层往下走，接收端则从链路层往上走。

举例说明：首先作为发送端的客户端在应用层（HTTP协议）发送一个想看某个Web页面的HTTP请求。

接着，为了传输方便，在传输层（TCP协议）把从应用层处接收到的数据（HTTP请求报文）进行分割，并在各个报文上打上标记序号及端口号后转发给网络层。

在网络层（IP协议），增加作为通信目的地的MAC地址后转发给链路层。这样一来，发给网络的通信请求就准备齐全了。

接收端的服务器在链路层接收到数据，按序往上层发送，一直到应用层，但传输到应用层，才能算真正接收到客户端发送过来的HTTP请求。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/TCP-IP%E9%80%9A%E4%BF%A1%E4%BC%A0%E8%BE%93%E6%B5%81%E7%A8%8B2.jpg?Expires=1792482023&OSSAccessKeyId=TMP.3Ky6ZDDBkgifz8bBz6oEGLQBK5WwxMQBM7z4zBFs4emATVyPfJqZzfxTMEPBoDM3ByNLUGRSLx8YdNp9Z87CgfyxGeA7bi&Signature=KyXgyaNpJ9VvC47ZUWxWbVm%2FVIM%3D)

发送端在层与层之间传输数据，每经过一层必定会被打上一个该层所属的首部信息。反之，接收端在层与层传输数据时，每经过一层时，会把对应的首部去掉。

这种把数据信息包装起来的做法叫封装。

## 负责传输的IP协议

按层次分，IP(Internet Protocol)网际协议位于网络层。几乎所有使用到网络的系统都会使用到IP协议。

IP协议的作用是把各种数据包传送给对方。而保证确实传送到对方那里，则需要满足各类条件，其中最重要的两个条件是IP地址和MAC地址(Media Access Control Address).

IP地址指明了节点被分配到的地址，MAC地址是网卡所属的固定地址。IP地址可以和MAC地址进行配对。IP地址可以变化，MAC地址基本上不会更改。

### 使用ARP协议凭借MAC地址进行通信

IP间的通信依赖MAC地址，在网络上，通信的双方在同一局域网的情况下是很少的，通常是经过多台计算机和网络设备中转才能连接到对方，而进行中转的时候，会利用下一站中转设备的MAC地址来搜索下一个中转目标。这时，会采用ARP协议(Address Resolution Prorocol)。ARP是一种用于解析地址的协议，根据通信方的IP地址反查到对方的MAC地址。

### 路由选择

在到达通信目标前的中转过程中，那些计算机和路由器等网络设备只能获悉到很粗略的传输路线，这种机制称为路由选择。

## 确保可靠性的TCP协议

按层次分，TCP位于传输层，提供可靠的字节流服务。

所谓的字节流服务(Byte Stream Service)是指，为了方便传输，将大块数据分割成以报文段为单位的数据包进行管理。简而言之，TCP协议为了更容易的传送大数据菜吧数据分割，而且TCP协议能够确认数据最终是否送达到对方。

### 三次握手

为了准确无误地将数据送达目的处，TCP协议采用了三次握手(three-way handshaking)策略。用TCP协议把数据包送出去后，TCP不会对传送后的情况置之不理，它一定会向对方确认是否成功送达。握手过程中使用了TCP的标志——SYN(synchronize)和ACK(acknowledegment)。

发送端首先会发送一个带SYN标志的数据包给对方，接收端收到后，会回传一个带有SYN/ACK标志的数据包以示传达确认信息。最后发送端再回传一个带ACK标志的数据包代表握手结束。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E4%B8%89%E6%AC%A1%E6%8F%A1%E6%89%8B.HEIC?Expires=1792481867&OSSAccessKeyId=TMP.3Ky6ZDDBkgifz8bBz6oEGLQBK5WwxMQBM7z4zBFs4emATVyPfJqZzfxTMEPBoDM3ByNLUGRSLx8YdNp9Z87CgfyxGeA7bi&Signature=0PONNMwSGKr3Tc8ceWYBErD9npM%3D)

除了三次握手之外，TCP协议还有其他各种手段用来保证通信的可靠性。

## 负责域名解析的DNS服务

DNS(Domain Name System)服务和HTTP协议一样位于应用层，它提供域名到IP地址之间的解析服务。

计算机可以被赋予IP地址，也可以被赋予主机名和域名。用户通常使用主机名和域名访问对方的计算机，但是让计算机去理解名称就相对困难了，因为计算机更擅长处理一串数字。

DNS协议通过域名查找到IP地址，或逆向从IP地址反查域名的服务。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/DNS%E6%9C%8D%E5%8A%A1.HEIC?Expires=1792484635&OSSAccessKeyId=TMP.3Ky6ZDDBkgifz8bBz6oEGLQBK5WwxMQBM7z4zBFs4emATVyPfJqZzfxTMEPBoDM3ByNLUGRSLx8YdNp9Z87CgfyxGeA7bi&Signature=dpX3hb9LPRw3zEQ%2BpgDqPqqJiVM%3D)

## 各种协议与HTTP协议的关系

通过以下的图了解到IP协议、TC片协议和DNS服务在使用HTTP协议的通信过程中各自发挥的作用。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E9%80%9A%E4%BF%A1%E6%97%B6%E5%90%84%E7%A7%8D%E5%8D%8F%E8%AE%AE%E7%9A%84%E4%BD%9C%E7%94%A8.HEIC?Expires=1792484762&OSSAccessKeyId=TMP.3Ky6ZDDBkgifz8bBz6oEGLQBK5WwxMQBM7z4zBFs4emATVyPfJqZzfxTMEPBoDM3ByNLUGRSLx8YdNp9Z87CgfyxGeA7bi&Signature=mSZSW7kCgzmWhtQHDRP1W4SLzvc%3D)

# URI和URL

URL(统一资源定位符)：正是使用Web浏览器等访问Web网页是需要输入的网页地址。

URI是Uniform Resource Identifier的缩写。

## Uniform

规定统一的格式可方便处理多种不同类型的资源，而不用根据上下文环境在识别资源指定的访问方式。

## Resource

资源的定义是“可标识的任何东西”。不仅是文档文件，图片或者服务(例如当天的天气预报)等能够区别于其他类型的，都可以作为资源。另外，资源不仅可以是单一的，也可以是多数的集合。

## Identifier

标识可标识的对象，也称为标识符。

综上所述，**URI**就是某个协议方案表示的资源的定位标识符。**协议方案**是指访问资源所使用的协议类型的名称。

采用HTTP协议时，协议方案就是http。除此之外，还有ftp、mailto、telnet、file等。标准的URI协议方案有30种左右，由隶属于国际互联网资源管理的非营利社团ICANN(Internet Corporation for Assigned Names and Numbers,互联网名称和数字地址分配机构)的IANA(Internet Assigned Numbers Authority，互联网号码分配局)管理颁布。

URI用字符串标识某一互联网资源，URL表示资源的地址，可见URL是URI的子集。

URI通用语法如下：

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/URI%E9%80%9A%E7%94%A8%E8%AF%AD%E6%B3%95.png?Expires=1792655478&OSSAccessKeyId=TMP.3Kw2jHg8EPJar1LAwcmwZZuycY4SK2gyfKbZSRpkDSjS6BfQYWtaGBoTG9bXYoZKSxVE7sF696Wkf9krmpmpWr4UWzWvst&Signature=75xmV7WNrWdlb9dfh8yYBzYDJiw%3D)

## URI格式

表示指定的URI，要使用涵盖全部必要信息的绝对URI、绝对URL以及相对URL。相对URL是指从浏览器中基本URI处指定的URL，形如/image/logo.gif。

绝对URI的格式如下：

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E7%BB%9D%E5%AF%B9URI%E6%A0%BC%E5%BC%8F.png?Expires=1792655711&OSSAccessKeyId=TMP.3Kw2jHg8EPJar1LAwcmwZZuycY4SK2gyfKbZSRpkDSjS6BfQYWtaGBoTG9bXYoZKSxVE7sF696Wkf9krmpmpWr4UWzWvst&Signature=%2B2RofC3NRbsxJBu1cIz6xSAjrrE%3D)

使用http:或者https:等协议方案名获取访问资源时要指定的协议类型。不区分大小写，最后附一个冒号。

也可食用data:或者javascript:这类指定数据或者脚本程序的方案名。

### 登录信息（登录认证）

指定用户名和密码作为从服务器端获取资源时必要的登录信息（身份认证）。可选项。

### 服务器地址

使用绝对URI必须指定待访问服务器地址，地址可以时baidu.com这种DNS可解析的名称，或者是192.168.1.1这类IPv4地址，还可以是[0:0:0:0:0:0:0:1]这样用方括号括起来的IPV6地址。

### 服务器端口号

指定服务器连接的网络端口号。可选项，若用户省略则自动使用默认端口号。

### 带层次的文件路径

指定服务器上的文件路径来定位特指的资源。

### 查询字符串

针对已指定的文件路径内的资源，可以使用查询字符串传入任意参数，此项可选。

### 片段标识符

使用片段标识符通常可标记处已获取资源中的子资源（文档内的某个位置）。但在RFC中并没有明确规定其使用方法。此项可选。

# HTTP协议

## HTTP协议用户客户端和服务器端之间的通信

在两台计算机之间使用HTTP协议通信时，在一条通信线路上必定有一端是客户端，有一端是服务端，实际情况下，两台计算机作为客户端和服务器端的角色有可能互换，但是就仅仅一条通信路线来说，服务器端和客户端的角色是确定的。

## 请求报文

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%AF%B7%E6%B1%82%E6%8A%A5%E6%96%87%E7%9A%84%E6%9E%84%E6%88%90.jpg?Expires=1792658284&OSSAccessKeyId=TMP.3Kw2jHg8EPJar1LAwcmwZZuycY4SK2gyfKbZSRpkDSjS6BfQYWtaGBoTG9bXYoZKSxVE7sF696Wkf9krmpmpWr4UWzWvst&Signature=29y2GGRtdDB%2BXHTFxyyLeUHa3DE%3D)

POST表示请求访问服务器的类型，成为**方法**。

/form/entry表示请求访问的资源对象，也叫请求URI。

最后的HTTP/1.1 即HTTP的版本号，用来提示客户端使用的HTTP协议的功能。

请求报文是由请求方法、请求URI、协议版本、可选的首部字段和内容实体构成的。

## 响应报文

接收到请求的服务器，会将请求内容的处理结果以响应的形式返回。

起始行的HTTP/1.1表示服务器对应的HTTP版本。

紧挨着的200OK代表请求的处理结果的状态码以及原因短语。

下一行显示创建响应的日期时间是首部字段内的一个属性。

接着以一空行分隔，之后的内容成为资源实体的主体。

响应报文基本上由协议版本、状态码（表示请求成功或者失败的数字）、用以解释状态码的原因短语、可选的响应首部字段以及实体主体。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E5%93%8D%E5%BA%94%E6%8A%A5%E6%96%87%E6%9E%84%E6%88%90.jpg?Expires=1792658620&OSSAccessKeyId=TMP.3Kw2jHg8EPJar1LAwcmwZZuycY4SK2gyfKbZSRpkDSjS6BfQYWtaGBoTG9bXYoZKSxVE7sF696Wkf9krmpmpWr4UWzWvst&Signature=Yx8WAFPj%2FEv9cGFrXNQnnqXMt%2F8%3D)

## HTTP是不保存状态的协议。

HTTP是一种不保存状态，即无状态协议。协议对发送过的请求或者响应都不做持久化处理。

使用HTTP协议，每当有新的请求发送时，就会有对应的新响应产生。协议本身并不保留之前一切的请求或者响应报文的信息。这是为了更快地处理大量事务，确保协议的可伸缩性，而特意把HTTP协议设计成如此简单的。

HTTP/1.1虽然是无状态协议，但是为了实现期望的保持状态的功能，引入了Cookie技术。有了Cookie技术再使用HTTP协议通信，就可以管理状态了。

## 请求URI定位资源

HTTP协议使用URI定位互联网上的资源。

当客户端请求访问资源而发送请求时，需要在请求报文中包含请求URI。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%AF%B7%E6%B1%82URI%E7%A4%BA%E4%BE%8B.jpg?Expires=1792659659&OSSAccessKeyId=TMP.3Kw2jHg8EPJar1LAwcmwZZuycY4SK2gyfKbZSRpkDSjS6BfQYWtaGBoTG9bXYoZKSxVE7sF696Wkf9krmpmpWr4UWzWvst&Signature=dShDvUP0Z%2BxxIPLuBbP8tmPq1ec%3D)

请求指定URI的方式：

- URI为完整的请求URI
- 在首部字段Host中写明网络域名或者IP地址
- * 代替

如果不是访问特定资源而是对服务器本身发起请求，可以用一个*代替请求URI。

## 告知服务器意图的HTTP方法

### GET：获取资源

GET方法用来请求被URI标别的资源。指定的资源经服务器端解析后返回响应内容。也就是说，如果请求的资源是文本，保持原样返回。如果是像CGI（Common Gateway Interface，通用网关接口）那样的程序，则返回程序执行后的输出结果。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/GET%E6%96%B9%E6%B3%95.jpg?Expires=1792728166&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=BtlB2RwaRdQ%2BMgEu6r2Xby%2FvdrQ%3D)

### POST：传输实体主体

POST方法用来传输实体的主体。虽然说POST的功能和GET很类似，但是POST的主要目的并不是获取响应的主体内容。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/POST%E6%96%B9%E6%B3%95.jpg?Expires=1792728474&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=M0astk8cWnveY0Bt9irlfmnitMQ%3D)

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/POST%E6%96%B9%E6%B3%95%E7%A4%BA%E4%BE%8B.jpg?Expires=1792728487&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=IIhirOyRN%2BD60LPWMmdcCvpyZEw%3D)

### PUT：传输文件

PUT方法用来传输文件。就像FTP协议的文件上传一样。要求在请求报文的主体中包含文件内容，然后保存到请求URI指定的位置。

但是鉴于HTTP/1.1的PUT方法自身不带验证机制，任何人都可以上传文件，存在安全性问题，因此一般的Web网站不使用该方法。若配合Web应用程序的验证机制，或者架构设计采用REST（Representational State Transfer，表证状态转移）标准的同类Web网站，就可能会开放使用PUT方法。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/PUT%E6%96%B9%E6%B3%95.jpg?Expires=1792728750&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=H3awPZG7h9OP3KcT4ApvbmwRYGk%3D)

### HEAD：获取报文首部

HEAD方法和GET方法一样，只是不返回报文的主体部分。用于确认URI的有效性及资源更新的日期时间等。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/HEAD%E6%96%B9%E6%B3%95.heic?Expires=1792728936&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=08iBuWWHrMdN15PuerAvpKC1STc%3D)

### DELETE：删除文件

DELETE方法用来删除文件，是与PUT相反的方法。DELETE方法按请求URI删除指定的资源。

但是HTTP/1.1的DELETE方法本身和PUT方法一样不带验证机制，所以一般的WEb网站也不使用DELETE方法。当配合Web应用程序的验证机制，或者遵守REST标准时候还是有可能开放使用的。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/DELETE%E6%96%B9%E6%B3%95.jpg?Expires=1792729174&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=rxfh7bgLYbCJpjOw4oic0XhTrxw%3D)

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/DELETE%E6%96%B9%E6%B3%95%E7%A4%BA%E4%BE%8B.jpg?Expires=1792729244&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=YwUmRvIWkjJregVDx7ZPaJNWX9o%3D)

### OPTIONS：询问支持的方法

OPTIONS方法用来查询针对请求URI的指定资源支持的方法。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/OPTIONS%E6%96%B9%E6%B3%95.jpg?Expires=1792736998&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=S289d0qU7obMUHc8rDNRduLCk1I%3D)

### TRACE：追踪路径

TRACE方法是让Web服务器端将之前的请求通信返回给客户端的方法。

发送请求时，在Max-Forwards首部字段中填入数值，每经过一个服务器端就将该数字减1，当数值刚好减到0，就停止传输，最后接收到请求的服务器端则返回状态码200 OK的响应。

客户端通过TACE方法可以查询到发送出去的请求是怎么样被加工修改/篡改的。这是因为，请求想要连接到源目标服务器可能会通过代理中转，TRACE方法就是用来确认连接过程中发生的一系列操作。

TRACE方法本来就不怎么常用，再加上它容易引发XST（Cross-Site Tracing，跨站追踪),通常就更不会用到了。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/TRACE%E6%96%B9%E6%B3%95.jpg?Expires=1792737374&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=CA11%2BWU19ai%2BIj%2F0IsipQY7eeIU%3D)

### CONNECT：要求用隧道协议连接代理

CONNECT方法要求在与代理服务器通信时建立隧道，实现用隧道协议进行TCP通信。主要是用SSL(Secure Sockets Layer，安全套接层)和TLS(Transport Layer Security，传输层安全)协议把通信内容加密后经网络隧道传输。

CONNECT方法的格式如下：

```css
CONNECT 代理服务器名：端口号 HTTP版本
```

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/CONNECT%E6%96%B9%E6%B3%95.jpg?Expires=1792737652&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=ZAPY%2FVuUWKDUArXW3GobTqwnvk8%3D)

## 使用方法下达命令以及HTTP/1.0和HTTP/1.1支持的方法

向请求URI指定的资源发送请求报文时，采用成为方法的命令。

方法的作用在于，可以指定请求的资源按期望产生某种行为。

方法名区分大小写，注意要用大写字母。

| 方法 | 说明 | 支持的HTTP协议版本 |
| --- | --- | --- |
| GET | 获取资源 | 1.0、1.1 |
| POST | 传输实体的主体 | 1.0、1.1 |
|  PUT | 传输文件 | 1.0、1.1 |
| HEAD | 获取报文的首部 | 1.0、1.1 |
| DELETE | 删除文件 | 1.0、1.1 |
| OPTIONS | 询问支持的方法 | 1.1 |
| TRACE | 追踪路径 | 1.1 |
| CONNECT | 要求用隧道协议连接代理 | 1.1 |
| LINK | 建立和资源之间的联系 | 1.0 |
| UNLINK | 断开连接关系 | 1.0 |

LINK和UNLINK已经被HTTP/1.1废弃，不再支持。

## 持久连接节省通信量

HTTP协议的初始版本中，每进行一次HTTP通信就要断开一次TCP连接。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E4%B8%89%E6%AC%A1%E6%8F%A1%E6%89%8B.HEIC?Expires=1792739564&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=flLGWhPM6gC3WmJzIgHN0BlciVA%3D)

以当年的通信情况来看，因为都是容量很小的文本传输，所以即使这样也没有多大问题。可随着HTTP的普及，文档中包含大量图片的情况多了起来。

比如，使用浏览器浏览一个包含多张图片的HTML页面时，在发送请求访问HTML页面资源的同时，也会请求该HTML页面里包含的其他资源。因此，每次的请求都会造成无所谓的TCP连接的建立和断开，增加通信量的开销。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E5%A4%9A%E6%AC%A1TCP%E8%BF%9E%E6%8E%A5.jpg?Expires=1792739766&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=1QI4qAj0MG0yZ0C7FVzingJd7ec%3D)

### 持久连接

为了解决上述问题，HTTP/1.1和一部分的HTTP/1.0实现想出了持久连接（HTTP Persistent Connections，也称为HTTP keep-alive或HTTP connection reuse）的方法。持久连接的特点是，只要任意一端没有明确提出断开连接，则保持TCP连接状态。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E6%8C%81%E4%B9%85%E8%BF%9E%E6%8E%A5.jpg?Expires=1792740623&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=8j%2BaUoE4qm86hR%2BjSlrkjMoVoHI%3D)

持久连接旨在建立1次TCP连接后进行多次请求和响应的交互。

持久连接的好处在于减少了TCP连接的重复建立和断开所造成的额外开销，减轻了服务器端的负载。另外，减少开销的那部分时间，使HTTP请求和响应能够更早的结束，这样Web页面的显示速度也相应的提高了。

在HTTP/1.1中，所有的连接默认都是持续连接，但在HTTP/1.0内并未标准化。虽然有一部分服务器通过非标准的手段实现了持久连接，但服务器端不一定能够支持持久连接。毫无疑问，除了服务器端，客户端也需要持久连接。

### 管线化

持久连接使得多数请求以管线化方式发送成为可能。从前发送请求后需等待并接收到响应，才能发送下一个请求。管线化技术出现后，不用等待响应亦可直接发送下一个请求。

这样就能够做到同时并行发送多个请求，而不需要一个接一个地等待响应了。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E7%AE%A1%E7%BA%BF%E5%8C%96.jpg?Expires=1792740588&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=EPfeu%2BMxlkZyQ%2BNV1NhJy6Q3QUI%3D)

当请求一个包含10张图片的HTML Web页面，与挨个连接相比，用持久连接可以让请求更快地结束。而管线化技术则比持久连接更快。请求数越多，时间差越明显。

## 使用Cookie的状态管理

HTTP是无状态协议，他不对之前发生过的请求和响应的状态进行保存，也就是说，无法根据之前的状态进行本次的请求处理。

无状态协议当然也有他的优点，由于不必保存状态，自然可减少服务器的CPU以及内存资源的消耗。

在保留无状态协议的这个特征的同时，又要解决类似的矛盾问题，于是引入了Cookie技术。Cookie技术通过在请求和响应报文中写入Cookie信息来控制客户端的状态。

Cookie会根据从服务器端发送的响应报文内的一个叫做Set-Cookie的首部字段信息，通知客户端保存Cookie。当下次客户端再往该服务区发送请求时，客户端会自动在请求报文中加入Cookie值后发送出去。

服务器端发现客户端发过来的Cookie后，会去检查究竟是哪一个客户端发送过来的连接请求，然后对比服务器上的记录，最后得到之前的状态信息。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Cookie%E4%BA%A4%E4%BA%92.jpg?Expires=1792742545&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=Ne8qtYD4qPZiy%2FGhUJZPtb7DkB4%3D)

上图展示了Cookie交互的场景，HTTP请求报文和响应报文内容如下：

1. 请求报文（没有Cookie信息的状态）

    ```css
    GET /reader/ HTTP/1.1
    Host: hackr.jp
    * 首部字段内没有Cookie的相关信息
    ```

2. 响应报文（服务器端生成的Cookie信息）

    ```css
    HTTP/1.1 200 OK
    Date: Tue,12 Jul 2021 07:12:20 GMT
    Server: Apache
    <Set-Cookie: sid=1342077140226724;path=/;expires=Wed,=>10-Oct-12 07:12:20 GMT>
    COntent-Type: text/plain;charset=UTF-8
    ```

3. 请求报文（自动发送保存着的Cookie信息）

    ```css
    GET /image/ HTTP/1.1
    Host: hackr.jp
    Cookie: sid=1342077140226724
    ```


# HTTP报文

用于HTTP协议交互的信息被称为HTTP报文。请求端的HTTP报文叫做请求报文，响应端的叫做响应报文。HTTP报文本身是由多行（用CR+LF作换行符）数据构成的字符串文本。

HTTP报文大致可以分为报文首部和报文主体两块，两者由最初出现的空行（CR+LF）来划分，通常，并不一定有报文主体。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/HTTP%E6%8A%A5%E6%96%87%E7%BB%93%E6%9E%84.jpg?Expires=1792744642&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=cHGZ50ypl2WqalOkZ%2F1MeiWmPHg%3D)

如图：HTTP报文结构

【报文首部】：服务器端或者客户端处理的请求或者响应的内容及属性

CR：回车符，16进制的0x0d

LF:：换行符，16进制的0x0a

【报文主体】：应被发送的数据

## 请求报文和响应报文的结构

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%AF%B7%E6%B1%82%E6%8A%A5%E6%96%87%E5%92%8C%E5%93%8D%E5%BA%94%E6%8A%A5%E6%96%87%E7%BB%93%E6%9E%84.jpg?Expires=1792744579&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=S1pxY1rnuZS%2BDvF%2FD9hN5V5knaU%3D)

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%AF%B7%E6%B1%82%E6%8A%A5%E6%96%87%E5%92%8C%E5%93%8D%E5%BA%94%E6%8A%A5%E6%96%87%E7%A4%BA%E4%BE%8B.jpg?Expires=1792744626&OSSAccessKeyId=TMP.3KvndRMAuu5CVjovZyjBYvZqKXTiZ5r9zhjyyYbfg5aAqBQWkuUU1mTNgKshB3YP71maro2TKvgBwi3GEfZBMN2AF3Xokw&Signature=f31Jv4SnRegZaVig%2F%2Bxr%2B7YqWVE%3D)

请求报文和响应报文的首部内容由以下数据组成：

- 请求行

  包含请求的方法，请求URI和HTTP版本。

- 状态行

  包含表明响应结果的状态码，原因短语和HTTP版本。

- 首部字段

  包含表示请求和响应的各种条件和属性的各类首部。

  一般有4种首部，分别是：通用首部、请求首部、响应首部和实体首部。

- 其他

  可能包含HTTP的RFC里为定义的首部（Cookie等）。


# 编码提升传输效率

HTTP在传输数据时可以按照数据原貌直接传输，但可以在传输过程中通过编码提升传输速率。通过在传输时编码，能有效地处理大量的访问请求。但是编码的操作需要计算机来完成，因此会消耗更多的CPU等资源。

## 报文主体和实体主体的差异

- 报文

报文时HTTP通信中的基本单位，由8位组字节流组成，通过HTTP通信传输。

- 实体

实体作为请求或响应的有效载荷数据被传输，其内容由实体首部和实体主体组成。

HTTP报文的主体用于传输请求或响应的实体主体。

通常，报文主体等于实体主体。只有当传输中进行编码操作时，实体主体的内容发生变化，才导致它和报文主体产生差异。

## 压缩传输的内容编码

向待发送邮件增加附件时，为了使邮件容量小，我们会先用ZIP压缩文件之后再添加附件发送。HTTP协议中有一种被称为内容编码的功能也可以进行类似的操作。

内容编码指明应用在实体内容的编码格式，并保持实体信息原样压缩。内容编码后的实体由客户端接收并负责解码。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E5%86%85%E5%AE%B9%E7%BC%96%E7%A0%81.jpg?Expires=1792994974&OSSAccessKeyId=TMP.3KzDKKWg8Fzka2SsBFrRSZsJFnQbwmayyUSftrVVnGbypvadry3SkYRv8i1MUVm3rT8vcZ5nZcLuBDUuKqdFXfhYgWz8Gw&Signature=sgdpiXWkTHvb%2FgwJzj55vqLapC8%3D)

常用的内容编码有以下几种

- gzip（GNU zip）
- compress（UNIX系统的标准压缩）
- deflate（zlib）
- identity（不经心编码）

## 分割发送的分块传输编码

在HTTP通信过程中，请求的编码实体资源尚未全部传输完成之前，浏览器无法显示请求页面。传输大量数据时，通过把数据分割成多块，能够让浏览器逐步显示页面。

这种把实体主体分块的功能成为分块传输编码。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E5%88%86%E5%9D%97%E4%BC%A0%E8%BE%93%E7%BC%96%E7%A0%81.jpg?Expires=1792995159&OSSAccessKeyId=TMP.3KzDKKWg8Fzka2SsBFrRSZsJFnQbwmayyUSftrVVnGbypvadry3SkYRv8i1MUVm3rT8vcZ5nZcLuBDUuKqdFXfhYgWz8Gw&Signature=dKDE3UP8crHWQZVuZDmHPqY9994%3D)

分块传输编码会将实体主体分成多个部分（块）。每一块都会用十六进制来标记块的大小，而实体主体的最后一块会使用“0（CR+LF）”来标记。

使用分块传输编码的实体主体会由接收的客户端负责解码，恢复到编码前的实体主体。

## 发送多种数据的多部分对象集合

发送邮件时，我们可以在邮件里写入文字并添加多分附件。这是因为采用了MIME（Multipurpose INternet Mail Extensions，多用途因特网邮件扩展）机制，它允许邮件处理文本、图视频等多个不同类型的数据。例如，图片等二进制数据以ASCII码字符串编码的方式指明，就是利用MIME来描述标记数据类型。而MIME扩展中会使用一种称为多部分对象集合的方法，来容纳多分不同类型的数据。

相应地，HTTP协议也采纳了多部分对象集合，发送的一份报文主体内可含有多类型实体。通常是在图片或者文本文件等上传时使用。

多部分对象集合包含的对象如下：

- multipart/form-data

  在Web表单文件上传时使用

  示例：

    ```css
    Content-Type: multipart/form-data; **boundary=AaB03x**
    
    **- - AaB03x**
    Content-Disposition: form-data; name="fieldl"
    Joe Blow
    **- -AaB03x**
    Content-Disposition: form-data; name="pics"; filename="filel.txt"
    Content-Type: text/plain
    ・・・ （ file1.txt的数据）
    ...
    **- -AaB03x--**
    ```

- multipart/byteranges

  状态码206响应报文包含了多个范围的内容时使用

  示例：

    ```css
    HTTP/1.1 206 Partial Content
    Date: Fri, 13 Jul 2012 02:45:26 GMT
    Last-Modified: Fri, 31 Aug 2007 02:02:20 GMT
    Content-Type: multipart/byteranges; **boundary=THIS STRING SEPARATES**
    
    **- -THIS_STRING_SEPARATES**
    Content - Type: application pat
    Content-Range: bytes 500-999/8000
    
    •••（范围指定的数据）•••
    **--THIS_ STRING_SEPARATES**
    Content-Type: application/pdf
    Content-Range: bytes 7000-7999/8000
    
    .•（范围指定的数据）•••
    **- - THIS_ STRING_SEPARATES- -**
    ```


在HTTP 报文中使用多部分对象集合时，需要在首部字段里加上Content-Type。。
使用boundary 字符串来划分多部分对象集合指明的各类实体。在boundary学符串指定的各个实体的起始行之前插入“ --”标记（例如：--AaB03x、-THIS_STRING_SEPARATES），而在多部分对象集合对应的字符串的最后插入“--”标记（例如：--AaB03x-、--THIS_STRING_SEPARATES--）作 结束。
多部分对象集合的每个部分类型中，都可以含有首部字段。另外，可以在某个部分中嵌套使用多部分对象集合。

## 获取部分内容的范围请求

以前，用户不能使用现在这种高速的带宽访问互联网，当时，下素一个尺寸稍大的图片或文件就已经很吃力了。如果下载过程中遇到网绛中断的情况，那就必须重头开始。为了解决上述问题，需要一种可恢复的机制。<u>所谓恢复是指能从之前下载中断处恢复下载。</u>

要实现该功能需要指定下载的实体范围。像这样，指定范围发送的请求叫做范围请求。
对一份10000字节大小的资源，如果使用范围请求，可以只请求5001~10000字节内的资源。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%8C%83%E5%9B%B4%E8%AF%B7%E6%B1%82.jpg?Expires=1792998793&OSSAccessKeyId=TMP.3KzDKKWg8Fzka2SsBFrRSZsJFnQbwmayyUSftrVVnGbypvadry3SkYRv8i1MUVm3rT8vcZ5nZcLuBDUuKqdFXfhYgWz8Gw&Signature=4r8k%2B6Z1bWNwYdEZnyWf0OP01m0%3D)

执行范围请求时，会用到首部字段 Range 来指定资源的byte 范围。

byte范围的指定形式如下。

- 5001~10 000字节

    ```css
    Range: bytes=5001-10000
    ```

- 从5001 字节之后全部

    ```css
    Range: bytes=5001-
    ```

- 从一开始到3000字节和5000-7000 字节的多重范图

    ```css
    Range:bytes=0-3000,5000-7000
    ```


针对范围请求，响应会返回状态码为206Partial Content的响应报文。对于多重范围的范围请求，响应i个会在首部字段Content-Type标明multipart/byteranges后返回响应报文。

如果服务器端无法响应范围请求，则会返回状态码200 OK和完整的实体内容。

## 内容协商返回最合适的内容

同一个Web 网站有可能存在着多份相同内容的页面。比如英语版和中文版的 Web 页面，它们内容上虽相同，但使用的语言都不同。
当浏览器的默认语言英语或中文，访问相同 URI 的Web 页面时，则会显示对应的英语版或中文版的Web 页面。这样的机制称为内容协商。

内容协商机制是指客户端和服务器端就响应的资源内容进行交涉，然后提供给客户端最为适合的资源。内容协商会以语言、字符集、编码方式等为基准判断响应的资源。

包含在请求报文中的某些首部字段（如下）就是判断的基准。

- Accept
- Accept-Charset
- Accept-Encoding
- Accept-Language
- Content-Language

内容协商技术有以下3种类型。

- 服务器驱动协商（Server-driven Negotiation）
  由服务器端进行内容协商。以请求的首部字段为参考，在服务器端自动处理。但对用户来说，以浏览器发送的信息作为判定的依据，并不一定能筛选出最优内容。
- 客户端驱动协商 （Agent-driven Negotiation）
  由客户端进行内容协商的方式。用户从浏览器显示的可选项列表中手动选择。还可以利用JavaScript 脚本在Web 页面上自动进行上述选择。比如按 OS 的类型或浏览器类型，自行切换成PC版页面或手机版页面。
- 透明协商（Transparent Negotiation）
  是服务器驱动和客户端驱动的结合体，是由服务器端和客户端各自进行内容协商的一种方法。

# HTTP状态码

状态码的职责是当客户端向服务器端发送请求时，描述返回的请求结果。借助状态码，用户可以知道服务器端是正常处理了请求，还是出现了错误。

状态码如 200 OK，以3位数字和原因短语组成。
数字中的第一位指定了响应类别，后两位无分类。

|  | 类别 | 原因短语 |
| --- | --- | --- |
| 1XX |  Informational （信息性状态码） | 接收的请求正在处理 |
| 2XX |  Success（成功状态码） | 请求正常处理完毕 |
| 3XX |  Redirection（重定向状态码） | 需要进行附加操作以完成请求 |
| 4XX |  Client Error（客户端错误状态码） | 服务器无法处理请求 |
| 5XX | Server Error（服务器错误状态码） | 服务器处理请求出错 |

只要遵守状态码类别的定义，即使改变 RFC2616中定义的状态码，或服务器嚼自行创建状态码都没问题。
仅记录在RFC2616上的HTTP状态码就达40种，若再加上WebDAV （Web-based Distributed Authoring and Vesioning. 基于万维网的分布式创作和版本控制）（RFC4918,5842）和附加 HHTTIP 状态码（RFC6585）等扩展，数量就达60余种。别看种类繁多，实际上经常使
用的大概只有14种。

## 2XX成功

2XX的响应结果表明请求被正常处理了。

### 200 OK

表示从客户端发来的请求在服务器端被正常处理了。
在响应报文内，随状态码一起返回的信息会因方法的不同而发生改变，比如，使用GET 方法时，对应请求资源的实体会作为响应返回；而使用HEAD 方法时，对应请求资源的实体主体不随报文首部作为响应返回（即在响应只返回首部，不会返回实体的主体部分）。

### 204 No Content

该状态码代表服务器接收的请求已成功处理，但在返回的响应报文中不含实体的主体部分。另外，也不允许返回任何实体的主体。比如，当从浏览器发出请求处理后，返回204响应，那么浏览器显示的页面不发生更新。

一般在只需要从客户端往服务器发送信息，而对客户端不需要发送新信息内容的情况下使用。

### 206 Partial Content

该状态码表示客户端进行了范围请求，而服务器成功执行了这部分的GET 请求。响应报文中包含由 Content-Range 指定范围的实体内容。

## 3XX 重定向

3XX响应结果表明浏览器需要执行某些特殊的处理以正确处理请求。

### 301 Moved Permanently

永久性重定向。该状态码表示请求的资源已被分配了新的URI，以后应使用资源现在所指的URI。也就是说，如果已经把资源对应的 URI保存为书签了，这时应该按Location 首部字段提示的URI重新保存。

### 302 Found

临时性重定向。该状态码表示请求的资源已被分配了新的URI，希望用户（本次）能使用新的 URI访问。

和301 Moved Permanently 状态码相似，但302状态码代表的资源不是被永久移动，只是临时性质的。换句话说，已移动的资源对应的URI 将来还有可能发生改变。比如，用户把 URL保存成书签，但不会像301状态码出现时那样去更新书签，而是仍旧保留返回302状态码的页面对应的 URI。

### 303 See Other

该状态码表示由于请求对应的资源存在着另一个 URI，应使用GET方法定向获取请求的资源。

303状态码和302 Found 状态码有着相同的功能，但303状态码明确表示客户端应当采用 GET 方法获取资源，这点与302状态码有区别。

<aside>
💡

当301、302、303响应状态码返回时，几乎所有的浏览器都会把
POST改成GET，并删除请求报文内的主体，之后请求会自动再次发送。
301、302 标准是禁止将 POST 方法改变成GET 方法的，但实际使用时大家都会这么做。

</aside>

### 304 Not Modified

该状态码表示客户端发送**附带条件的请求**时，服务器端允许请求访问资源，但因发生请求未满足条件的情况后，直接返回304 Not Mdified（服务器端资源未改变，可直接使用客户端未过期的缓存）。

304状态码返回时，不包含任何响应的主体部分。304虽然被划分在3XX类别中，但是和重定向没有关系。

<aside>
💡

附带条件的请求是指采用GET方法的请求报文中包含If-Match、If-Modified-Siince、If-None-Match、If-Range和If-Unmodified-Since中的任一首部。

</aside>

### 307 Temporary Redirect

临时重定向。该状态码与302 Found 有着相同的含义。尽管 302标准禁止 POST变换成 GET，但实际使用时大家并不遵守。

307会遵照浏览器标准，不会从 POST变成GET。但是，对于处理响应时的行为，每种浏览器有可能出现不同的情况。

## 4XX 客户端错误

### 400 Bad Request

该状态码表示请求报文中存在语法错误。当错误发生时，需修改请求的内容后再次发送请求。另外，浏览器会像200 OK一样对待该状态。

### 401 Unauthorized

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/401%E7%8A%B6%E6%80%81%E7%A0%81.jpg?Expires=1793082304&OSSAccessKeyId=TMP.3KwmrAVGQ7Hhg8JvzWp47rAYgfXePC4fehY7Kjcy4TvQdoRwF9ogHq3EZcQ2xZsq5mzKD36hTtbi2GRdmfMdhGaDUcentb&Signature=b6fd%2FIIZ%2BQED1%2FwpceHKAtXpN2g%3D)

该状态码表示发送的请求需要有通过HTTP 认证（BASIC认证、DIGEST认证）的认证信息。另外若之前已进行过1次请求，则表示用户认证失败。
返回含有401的响应必须包含一个适用于被请求资源的WWW-Authenticate 首部用以质询用户信息。当浏览器初次接收到401响应，会弹出认证用的对请窗口。

### 403 Forbidden

该状态码表明对请求资源的访问被服务器拒绝了。服务器端没有必要给出拒绝的详细理由，但如果想作说明的话，可以在实体的主体部分对原因进行描述，这样就能让用户看到了。

未获得文件系统的访问授权，访问权限出现某些问题（从未授权的发送源IP地址试图访问）等列举的情况都可能是发生403的原因。

### 404 Not Found

该状态码表明服务器上无法找到请求的资源。除此之外，也可以在服务器端拒绝请求且不想说明理由时使用。

## 5XX 服务器错误

5XX 的响应结果表明服务器本身发生错误。

### 500 Internal Server Error

该状态码表明服务器端在执行请求时发生了错误。也有可能是Web应用存在的bug或某些临时的故障。

### 503 Service Unavailable

该状态码表明服务器暂时处于超负载或正在进行停机维护，现在无法处理请求。如果事先得知解除以上状况需要的时间，最好写入 Rerty-After 首部字段再返回给客户端。

# 与HTTP协作的Web服务器

## 用单台虚拟主机实现多个域名

HTTP/1.1规范允许一台HTTP服务器搭建多个 Web 站点。比如，提供 Web 托管服务（Web Hosting Service）的供应商，可以用一台服务器为多位客户服务，也可以以每位客户持有的域名运行各自不同的网站。

这是因为利用了虚拟主机（Virtual Host，又称虚拟服务器）的功能。

即使物理层面只有一台服务器，但只要使用虚拟主机的功能，则可以假想已具有多台服务器。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%99%9A%E6%8B%9F%E4%B8%BB%E6%9C%BA.jpg?Expires=1793091980&OSSAccessKeyId=TMP.3KwmrAVGQ7Hhg8JvzWp47rAYgfXePC4fehY7Kjcy4TvQdoRwF9ogHq3EZcQ2xZsq5mzKD36hTtbi2GRdmfMdhGaDUcentb&Signature=yX32PrAhaGmozNLe3Udes3DkPQU%3D)

在相同的IP 地址下，由于虚拟主机可以寄存多个不同主机名和域名的Web 网站，因此在发送 HTTP 请求时，必须在 Host 首部内完整指定主机名或域名的 URI。

## 通信数据转发程序：代理、网关、隧道

HTTP 通信时，除客户端和服务器以外，还有一些用于通信数据转发的应用程序，例如代理、
网关和隧道。它们可以配合服务器工作。

这些应用程序和服务器可以将请求转发给通信线路上的下一站服务器，并且能接收从那台服务器发送的响应再转发给客户端。

- 代理
  代理是一种有转发功能的应用程序，它扮演了位于服务器和客户端“中间人”的角色，接收由客户端发送的请求并转发给服务器，同时也接收服务器返回的响应并转发给客户端。
- 网关
  网关是转发其他服务器通信数据的服务器，接收从客户端发送来的请求时，它就像自己拥有资源的源服务器一样对请求进行处理。有时客户端可能都不会察觉，自己的通信目标是一个网关。
- 隧道

  隧道是在相隔甚远的客户端和服务器两者之同进行中转，并保持双方通信连接的应用程序。


### 代理

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E4%BB%A3%E7%90%86%E6%9C%8D%E5%8A%A1%E5%99%A8.jpg?Expires=1793092456&OSSAccessKeyId=TMP.3KwmrAVGQ7Hhg8JvzWp47rAYgfXePC4fehY7Kjcy4TvQdoRwF9ogHq3EZcQ2xZsq5mzKD36hTtbi2GRdmfMdhGaDUcentb&Signature=FrtTZr3Ki1TICQHank6DLxrY%2B%2B0%3D)

代理服务器的基本行为就是接收客户端发送的请求后转发给其他服务器。代理不改变请求 URI，会直接发送给前方持有资源的目标服务器器。

持有资源实体的服务器被称为源服务器。从源服务器返回的响应通过代理服务器后再传给客户端。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E4%BB%A3%E7%90%86%E6%9C%8D%E5%8A%A1%E5%99%A8%E8%BF%BD%E5%8A%A0Via%E9%A6%96%E9%83%A8.jpg?Expires=1793092483&OSSAccessKeyId=TMP.3KwmrAVGQ7Hhg8JvzWp47rAYgfXePC4fehY7Kjcy4TvQdoRwF9ogHq3EZcQ2xZsq5mzKD36hTtbi2GRdmfMdhGaDUcentb&Signature=vFQQAGJkSNlCsvhOwLFG64qTPh8%3D)

在 HTTP通信过程中，可级联多台代理服务器，每次通过代理服务器转发请求或响应时，会追加写入Via首部字段以标记经过的主机信息。

使用代理服务器的理由有：利用缓存技术減少网络带宽的流量，组织内部针对特定网站的访问控制，以获取访间日志为主要目的，等等。

代理有多种使用方法，按两种基准分类。一种是是否使用缓存，另一种是是否会修改报文。

- 缓存代理

  代理转发响应时，缓存代理（Caching Proxy）会预先将资源的副本（缓存）保存在代理服务器上。
  当代理再次接收到对相同资源的请求时，就可以不从源服务器那里获取资源，而是将之前缓存的资源作为响应返回。

- 透明代理

  转发请求或响应时，不对报文做任何加工的代理类型被称为透明代理（Transparent Proxy）。反之，对报文内容进行加工的代理被称为非透明代理。


### 网关

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E7%BD%91%E5%85%B3.jpg?Expires=1793092901&OSSAccessKeyId=TMP.3KwmrAVGQ7Hhg8JvzWp47rAYgfXePC4fehY7Kjcy4TvQdoRwF9ogHq3EZcQ2xZsq5mzKD36hTtbi2GRdmfMdhGaDUcentb&Signature=HNEHrTf%2F72SSW0Zu4%2BVUOZg4aEc%3D)

如图：利用网关可以由HTTP请求转化为其他协议通信。

网关的工作机制和代理十分相似。而网关能使通信线路上的服务器提供非 HTTP 协议服务。

利用网关能提高通信的安全性，因为可以在客户端与网关之间的通信线路上加密以确保连接的安全。比如，网关可以连接数据库，使用SQL 语句查询数据。.另外，在Web 购物网站上进行信用卡结算时，网关可以和信用卡结算系统联动。

### 隧道

隧道可按要求建立起一条与其他服务器的通信线路，届时使用SSL等加密手段进行通信。隧道的目的是确保客户端能与服务器进行安全的通信。

隧道本身不会去解析 HTTP 请求。也就是说，请求保持原样中转给之后的服务器。隧道会在通信双方断开连接时结束。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E9%9A%A7%E9%81%93.jpg?Expires=1793092887&OSSAccessKeyId=TMP.3KwmrAVGQ7Hhg8JvzWp47rAYgfXePC4fehY7Kjcy4TvQdoRwF9ogHq3EZcQ2xZsq5mzKD36hTtbi2GRdmfMdhGaDUcentb&Signature=Ne%2FA0iuxZgmM5TF9rCh2TLkgmlc%3D)

通过隧道的传输，可以和远距离的服务器安全通信。隧道本身时透明的，客户端不用在意隧道的存在。

## 保存资源的缓存

缓存是指代理服务器或客户端本地磁盘内保存的资源副本。、利用缓存可减少对源服务器的访回，因此也就节省了通信流量和通信时间。

缓存服务器是代理服务器的一种，并归类在缓存代理类型中。

缓存服务器的优势在于利用缓存可避免多次从源服务器转发资源。因此客户端可就近从缓存服务器上获取资源，而源服务器也不必多次处理相同的请求了。

### 缓存的有效期

即使缓存服务器内有缓存，也不能保证每次都会返回对同资源的请求，因为这关系到被缓存资源的有效性问题。

当遇上源服务器上的资源更新时，如果还是使用不变的缓存，那这会演变成返回更新前的“旧”资源了。

即使存在缓存，也会因为客户端的要求、缓存的有效期等因素，向源服务器确认资源的有效性。若判断缓存失效，缓存服务器将会再次源服务器上获取“新”资源。

### 客户端缓存

缓存不仅可以存在于要在服务器内，还可以存在签户端浏览器中。以Internet Explorer 程序为例，把客户端缓存称为临时网络文件。

浏览器缓存如果有效，就不必再向源服务器清求相同的资源了，可以直接从本地磁盘内读取。

另外，和缓存服务器相同的一点起。当判定缓存过期后。会向源服务器确认资源的有效性。若判定浏览器缓存实效，浏览器会再次请求新资源。

## 在HTTP出现之前的协议

### FTP (File Transfer Protocol )

传输文件时使用的协议。该协议历史久远，可追溯到1973年前后，比TCP/IP协议族的出现还要早。虽然它在1995年被 HTTP 的流量（Traffic）超越，但时至今日，仍被广泛沿用。

### NNTP ( Network News Transfer Protocol )

用于 NetNews电子会议室内传送消息的协议。在1986年前后出现，属于比较古老的一类协议。现在，利用Web 交换信息已成主流，所以该协议已经不怎么使用了。

### Archie

搜索 anonymous FTP公开的文件信息的协议。1990年前后出现，现在已经不常使用。

### WAIS（Wide Area Information Servers）

以关键词检索多个数据库使用的协议。1991年前后出现。由于现在已经被HTTP协议替代，也已经不怎么使用了。

### Gopher

查找与互联网连接的计算机内信息的协议。1991年前后出现。由于现在已经被HTTP协议替代，也已经不怎么使用了。

# HTTP首部

## HTTP报文首部

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/HTTP%E6%8A%A5%E6%96%87%E8%AF%B4%E6%98%8E.jpg?Expires=1793264765&OSSAccessKeyId=TMP.3Ky574hh2bTzy7SMdUVgV8fXR2WxprBxjMkxJm2tCeiiZUbRxVT64nbvC26J5mZ7Zrrfru4XuE4gZ8U6yb1zvUgeQWh6Hd&Signature=pFv7mNfqOf1sAMi1FrWUslijEIE%3D)

HTTP协议的请求和响应报文中必定包含 HTTP 首部。首部内容为客户端和服务器分别处理请求和响应提供所需要的信息。对于客户端用户来说，这些信息中的大部分内容都无须亲自查看。

### HTTP请求报文

在请求中，HTTP报文由方法、URI、HTTP版本、HTTP首部字段等部分构成。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%AF%B7%E6%B1%82%E6%8A%A5%E6%96%87.jpg?Expires=1793264671&OSSAccessKeyId=TMP.3Ky574hh2bTzy7SMdUVgV8fXR2WxprBxjMkxJm2tCeiiZUbRxVT64nbvC26J5mZ7Zrrfru4XuE4gZ8U6yb1zvUgeQWh6Hd&Signature=GpjoPJ6KYAlP8VzC3h7ALTpH5vQ%3D)

下面的示例是访问http://hackr.jp时，请求报文的首部信息。

```css
GET / HTTP/ 1.1
Host: hackr. jp
User-Agent: Mozi11a/5,0 (Windows NT 6.1; WOW64; EV:13.0) Gecko/=
20100101 Firefox/13. 0
Accept: text/html, application/xhtml +xml, application/xmI ;g=0.9,→
*/*; q=0. 8
Accept-Language: ja,en-uS;9=0.7,en;q=0.3
Accept -Encoding: gzip, deflate
DNT: 1
Connection: keep-alive
If-Modified-gince: Fri,31 Aug 2007 02:02:20 GMT
If -None-Match: "45bae1-16a-46d776ac"
Cache-Control:max-age=0
```

### HTTP响应报文

在响应中，HTTP 报文由HTTP版本、状态码（数字和原因短语）、HTTP 首部字段3部分构成。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E5%93%8D%E5%BA%94%E6%8A%A5%E6%96%87.jpg?Expires=1793264875&OSSAccessKeyId=TMP.3Ky574hh2bTzy7SMdUVgV8fXR2WxprBxjMkxJm2tCeiiZUbRxVT64nbvC26J5mZ7Zrrfru4XuE4gZ8U6yb1zvUgeQWh6Hd&Signature=JsWCIDjJR%2Fz0gM7zlqHuAHezi%2BM%3D)

以下示例是之前请求访问 http:/hackrjp/时，返回的响应报文的首
部信息。

```css
HTTP/1.1 304 Not Modified
Date: Thu, 07 Jun 2012 07:21:36 GMT
Server: Apache
Connection: close
Etag: "45bae1-16a-46d776ad"
```

## HTTP首部字段

在客户端与服务器之间以 HTTP 协议进行通信的过程中，无论是请求还是响应都会使用首部字段，它能起到传递额外重要信息的作用。

使用首部字段是为了给浏览器和服务器提供报文主体大小、所使用的语言、认证信息等内容。

HTTP 首部字段是由首部字段名和字段值构成的，中间用冒号“：”分隔。

```css
首部字段名：字段值
```

单个 HTTP 首部字段可以有多个字段值，中间用逗号“，”分隔。如下

```css
Keep-Alive: timeout=15, max=100
```

## 4 种 HTTP 首部字段类型

HTTP首部字段根据实际用途被分为以下4种类型。

- 通用首部字段（General Header Fields）

  请求报文和响应报文两方都会使用的首部。

- 请求首部字段（Request Header Fields）

  从客户端向服务器端发送请求报文时使用的首部。补充了请求的附加内容、客户端信息、响应内容相关优先级等信息。

- 响应首部字段（Response Header Fields）

  从服务器端向客户端返回响应报文时使用的首部。补充了响应的附加内容，也会要求客户端附加额外的内容信息。

- 实体首部字段 ｛Entity Header Fields）

  针对请求报文和响应报文的实体部分使用的首部。补充了资源内容更新时间等与实体有关的信息。


## HTTP/1.1首部字段一览

HTTP/1.1 规范定义了如下47种首部字段。

### 通用首部字段表格

| 首部字段名 | 说明 |
| --- | --- |
| Cache-Control | 控制缓存的行为 |
| Connection | 逐跳首部、连接的管理 |
| Date | 创建报文的日期时间 |
| Pragma | 报文指令 |
| Trailer | 报文末端的首部一览 |
| Transfer-Encoding | 指定报文主体的传输编码方式 |
| Upgrade | 升级为其他协议 |
| Via | 代理服务器的相关信息 |
| Warning | 错误通知 |

### 请求首部字段表格

| 首部字段名 | 说明 |
| --- | --- |
| Accept | 用户代理可处理的媒体类型 |
| Accept-Charset | 优先的字符集 |
| Accept-Encoding | 优先的内容编码 |
| Accept-Language | 优先的语言（自然语言） |
| Authorization | Web 认证信息 |
| Expect | 期待服务器的特定行为 |
| From | 用户的电子邮箱地址 |
| Host | 请求资源所在服务器 |
| If-Match | 比较实体标记（ETag） |
| If-Modified-Since | 比较资源的更新时间 |
| If-None-Match | 比较实体标记（与If-Match相反） |
| If-Range | 资源未更新时发送实体Byte 的范围请求 |
| If-Unmodified-Since | 比较资源的更新时间（与If-Modified-Since相反） |
| Max-Forwards | 最大传输逐跳数 |
| Proxy-Authorization | 代理服务器要求客户端的认证信息 |
| Range | 实体的字节范围请求 |
| Referer | 对请求中URI 的原始获取方 |
| TE | 传输编码的优先级 |
| User-Agent | HTTP 客户端程序的信息 |

### 响应首部字段表格

| 首部字段名 | 说明 |
| --- | --- |
| Accept-Ranges | 是否接受字节范围请求 |
| Age | 推算资源创建经过时间 |
| ETag | 资源的匹配信息 |
| Location | 令客户端重定向至指定URI |
| Proxy-Authenticate | 代理服务器对客户端的认证信息 |
| Retry-After | 对再次发起请求的时机要求 |
| 对再次发起请求的时机要求 | HTTP服务器的安装信息 |
| Vary | 代理服务器缓存的管理信息 |
| WWW-Authenticate | WWW-Authenticate |

### 实体首部字段表格

| 首部字段名 | 说明 |
| --- | --- |
| Allow | 资源可支持的HTTP方法 |
| Content-Encoding | 实体主体适用的编码方式 |
| Content-Language | 实体主体的自然语言 |
| Content-Length | 实体主体的大小（单位：字节） |
| Content-Location | 替代对应资源的URI |
| Content-MD5 | 实体主体的报文摘要 |
| Content-Range | 实体主体的位置范围 |
| Content-Type | 实体主体的媒体类型 |
| Expires | 实体主体过期的日期时间 |
| Last-Modified | 资源的最后修改日期时间 |

## 非 HTTP/1.1 首部字段

在HTTP协议通信交互中使用到的首部字段，不限于RFC2616中定义的47种首部字段。还有 Cookie、Set- Cookie 和 Content-Disposition等在其他 RFC 中定义的首部字段，它们的使用频率也很高。
这些非正式的首部字段统一归纳在RFC4229 HTTP Header Field Registrations。

## End-to-end 首部和 Hop-by-hop 首部

HTTP首部字段为定义缓存代理和非缓存代理的行为，分成2种类型。

- 端到端首部（End-to-end Header）

  分在此类别中的首部会转发给请求/响应对应的最终接收目标，且必须保存在由缓存生成的响应中，另外规定它必须被转发。

- 逐跳首部( Hop-by-hop Header)

  分在此类别中的首部只对单次转发有效，会因通过缓存或代理而不再转发。HTTP/1.1 和之后版本中，如果要使用 hop-by-hop 首部，需提供 Connection 首部字段。


下面列举了 HTTP/1.1中的逐跳首部字段。除这8个首部字段之外，其他所有字段都属于端到端首部。

- Connection
- Keep-Alive
- Proxy-Authenticate
- Proxy-Authorization
- Trailer
- TE
- Transfer-Encoding
- Upgrade

## HTTP/1.1通用首部字段详解

通用首部字段是指，请求报文和响应报文双方都会使用的首部。

### Cache-Control

通过指定首部字段Cache-Contol的指令，就能操作缓存的工作机制。

指令的参数是可选的，多个指令之间通过“，”分隔。首部字段Cache-Control 的指令可用于请求及响应时。

例如：

```css
Cache-Control: private, max-age=0, no-cache
```

**Cache-Control指令一览**

可用的指令按请求和响应分类如下所示。

缓存请求指令如下表：

| 指令 | 参数 | 说明 |
| --- | --- | --- |
| no-cache | 无 | 强制向源服务器再次验证 |
| no-store | 无 | 不缓存请求或响应的任何内容 |
| max-age = [秒] | 必需 | 响应的最大Age值 |
| max-stale（=[秒]） | 可省略 | 接收已过期的响应 |
| min-fresh = [秒] | 必需 | 期望在指定时间内的喃应仍有效 |
| no-transform | 无 | 代理不可更改媒体类型 |
| only-if-cached | 无 | 从缓存获取资源 |
| cache-extension | - | 新指令标记（token） |

缓存响应指令如下表：

| 指令 | 参数 | 说明 |
| --- | --- | --- |
| public | 无 | 可向任意方提供响应的缓存 |
| pnvate | 可省略 | 仅向特定用户返回响应 |
| no-cache | 可省略 | 缓存前必须先确认其有效性 |
| no-store | 无 | 不缓存请求或响应的任何内容 |
| no-transform | 无 | 代理不可更改媒体类型 |
| must-revalidate | 无 | 可缓存但必须再向源服务器进行确认 |
| proxy-revalidate | 无 | 要求中间缓存服务器对缓存的响应有效性再进行确认 |
| max-age = [秒] | 必需 | 响应的最大Age值 |
| s-maxage = [秒] | 必需 | 公共缓存服务器响应的最大Age值 |
| cache-extension | - | 新指令标记（token） |

#### public指令

```css
Cache-Control: public
```

当指定使用 public 指令时，则明确表明其他用户也可利用缓存。

#### private指令

```css
Cache-Control: private
```

当指定 private 指令后，响应只以特定的用户作为对象，这与public指令的行为相反。

缓存服务器会对该特定用户提供资源缓存的服务，对于其他用户发送过来的请求，代理服务器则不会返回缓存。

#### no-cache 指令

```css
Cache-Control: no-cache
```

使用no-cache 指令的目的是为了防止从缓存中返回过期的资源。

客户端发送的请求中如果包含 no-cache指令，“中间”的缓存服务器必须把客户端请求转发给源服务器，询问资源有没有更新，资源没有变，缓存服务器会把本地资源返回给客户端，资源变了，返回新内容，缓存服务器更新缓存后再返回给客户端。

```css
Cache-Control: no-cache=Location
```

由服务器返回的响应中，若报文首部字段 Cache-Control 中对 no-cache 字段名具体指定参数值，那么客户端在接收到这个被指定参数值的首部字段对应的响应报文后，就不能使用缓存。换言之，无参数值的首部字段可以使用缓存。只能在响应指令中指定该参数。

也就是说如果没有参数，可以存，复用缓存前必须校验（问问服务器有没有更新），只禁止缓存Location这个响应头字段，其他内容照常缓存。

#### no-store 指令

```css
Cache-Control: no-store
```

当使用 no-store 指令“时，暗示请求（和对应的响应）或响应中包含机密信息。

因此，该指令规定缓存不能在本地存储请求或响应的任一部分.

#### S-maxage 指令

```css
Cache-Control:s-maxage=604800（单位：秒）
```

s-maxage指令的功能和 max-age指令的相同，它们的不同点s-maxage指令只适用于供多位用户使用的公共缓存服务器。也就是说，对于向同一用户重复返回响应的服务器来说，这个指令没有任何作用。

另外，当使用 s-maxage 指令后，则直接忽略对 Expires 首部字段及max-age 指令的处理。

#### max-age 指令

```css
Cache-Control:max-age=604800（单位：秒）
```

缓存时间数值比指定时间数值更小，那么客户端就接收缓存的资源。另外，当指定 max-age 值为0，那么缓存服务器通常需要将请求转发给源服务器。

当服务器返回的响应中包含 max-age指令时，缓存服务器将不对资源的有效性再作确认，而 max-age 数值代表资源保存力缓存的最长时间。

应用HTTP/1.1 版本的缓存服务器遇到同时存在 Expires 首部字段的情况时，会优先处理max-age 指令，而忽略掉 Expires.首部字段。面HTTP/1.0版本的缓存服务器的情况却相反，max-age 指令会被忽略掉。

max-age=xxx有效期内免校验，直接返回缓存，过期了才校验。no-cache强制校验，每次用之前必须去校验是否有效。

#### min-fresh 指令

```css
Cache-Control: min-fresh=60（单位：秒）
```

min-fresh 指令要求缓存服务器返回至少还未过指定时间的缓存资源。

#### max-stale 指令

```css
Cache-Control: max-stale=3600（单位：秒）
```

使用max-stale可指示缓存资源，即使过期也照常接收。

如果指令未指定参数准，那么无论经过多久，客户端都会接收响应。

如果指令中指定了具体数值，那么即使过期，只要仍处于 max-stale的时间内，仍旧会被客户端接收。

#### only-if-cached 指令

```css
Cache-Control: only-if -cached
```

使用 only-if-cached 指令表示客户端仅在缓存服务器本地缓存目资源的情况下才会要求其返回。换言之，该指令要求缓存服务器不重加载响应，也不会再次确认资源有效性。若发生请求缓存服务器的本地缓存无响应，则返回状态码 504 Gateway Timeout。

#### must-revalidate 指令

```css
Cache-Control: must-revalidate
```

使用 must-revalidate 指令，代理会向源服务器再次验证即将返回的响应缓存目前是否仍然有效。

若代理无法连通源服务器再次获取有效资源的话，缓存必须给客户端一条504（Gateway Timeout）状态码。

另外，使用 must-revalidate 指令会忽略请求的 max-stale 指令（即使已经在首部使用了 max-stale，也不会再有效果）。

#### proxy-revalidate 指令

```css
Cache-Control: proxy-revalidate
```

proy-revalidane 指令要求所有的缓存服务器在接收到客户端带有该指令的请求返回响应之前，必须再次验证缓存的有效性。

#### no-transform 指令

```css
Cache -Control: no-transform
```

使用 no-transform 指令规定无论是在请求还是响应中，缓存都不能改变实体主体的媒体类型。

这样做可防止缓存或代理压缩图片等类似操作。

#### cache-extension token

```css
Cache-Control: private,community="UCI"
```

通过 cache-extension 标记（token），可以扩展 Cache-Control 首部字段内的指令。

如上例，Cache-Control 首部字段本身没有community 这个指令。借助 extension tokens 实现了该指令的添加。如果缓存服务器不能理解community 这个新指令，就会直接忽略。因此，extension tokens 仅对能理解它的缓存服务器来说是有意义的。

### Connection

Connection 首部字段具备如下两个作用。

- 控制不再转发给代理的首部字段
- 管理持久连接

#### 控制代理不再裝犮的首部字段

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E6%8E%A7%E5%88%B6%E4%B8%8D%E5%86%8D%E8%BD%AC%E5%8F%91%E4%BB%A3%E7%90%86%E7%9A%84%E9%A6%96%E9%83%A8%E5%AD%97%E6%AE%B5.jpg?Expires=1793332170&OSSAccessKeyId=TMP.3Kwezq6iCSvB4vPpXaoo2tCon1njEFRjym3Ft1nuhQT3urWpQxyMXYn5P2eBNHQQcyNNAMzCCzm73diuiSVGeAxeCNbp3R&Signature=vLJLs3AvqvylEOW03gaW8Iag4XA%3D)

```css
Connection：不再转发的首部字段名
```

在客户端发送请求和服务器返回响应内，使用 Connection 首部字段，可控制不再转发给代理的首部字段（即 Hop-by-hop 首部）。

#### 管理持久逹接

```css
Connection: close
Connection: Keep-Alive
```

HTTP/1.1版本的默认连接都是持久连接。为此，客户端会在持久连接上连续发送请求。当服务器端想明确断开连接时，则指定Connection 首部字段的值为 Close。

HTTP/1.1之前的HTTP版本的默认连接都是非持久连接。为此，如果想在旧版本的HTTP 协议上维持持续连接，则需要指定 Connection首部字段的值力 Keep-Alive。

### Date

首部字段Date 表明创建HTTP报文的日期和时间。

HTTP/1.I 协议使用在 RFC1123 中规定的日期时间的格式，如下示例。

```css
Date: Tue, 03 Jul 2012 04:40:59 GMT
```

之前的HTTP协议版本中使用在 RFC850中定义的格式

```css
Date: Tue, 03-Jul-12 04:40:59 GMT
```

除此之外，还有一种格式。它与C标准库内的 asctime() 函数的输出格式一致。

```css
Date: Tue Jul 03 04:40:59 2012
```

### Pragma

Pragma 是 HTTP/1.I之前版本的历史遗留字段，仅作为与HTTP/1.0的向后兼容而定义。
规范定义的形式唯一，如下所示。

```css
Pragma: no-cache
```

该首部字段属于通用首部字段，但只用在客户端发送的请求中。客户端会要求所有的中间服务器不返回缓存的资源。

所有的中间服务器如果都能以 HTTP/1.1 为基准，那直接采用Cache-Control: no-cache指定缓存的处理方式是最为理想的。但要整体掌握全部中间服务器使用的 HTTP 协议版本却是不现实的。因此，发送的请求会同时含有下面两个首部字段。

```css
Cache-Control: no-cache
Pragma: no-cache
```

### Trailer

首部字段Trailer会事先说明在报文主体后记录了哪些首部字段。该首部字段可应用在HTTP/1.1版本分块传输编码时。

<aside>
<img src="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" alt="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" width="40px" />

Trailer是一个预告头，告诉接收方，在整个报文主体（chunked分块）全部发完之后，末尾还会附带哪些首部字段。

**为什么需要？**因为普通HTTP头部是在内容发送之前一次性写完，但是有些信息要等全部内容都生成、传输完之后才能算出来。

配套的TE头客户端发送请求的时带上<u>TE:trailers</u>表示客户端支持接收trailer尾部字段，服务器才能发送trailer给它。

像Transfer-Encoding、Content-Length、Trailer本身，不允许放在Trailer里面。

Trailer必须配合Transfer-Encoding:chunked（分块传输）使用，普通Content-Length的报文不能使用Trailer。

</aside>

示例：

```css
HTTP/1. 1 200 OK
Date: Tue, 03 Jul 2012 04:40:56 GMT
Content-Type: text/html
...
Transfer-Encoding: chunked
Trailer: Expires
••（报文主体）••
0
Expires: Tue, 28 Sep 2004 23:59:59 GMT
```

### Transfer-Encoding

首部字段 Transfer-Encoding 规定了传输报文主体时采用的编码方式。

HTTP/L.1 的传输编码方式仅对分块传输编码有效。

### Upgrade

首部字段Upgrade 用于检测HTTP 协议及其他协议是否可使用更高的版本进行通信，其参数值可以用来指定一个完全不同的通信协议。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Upgrade.jpg?Expires=1793350959&OSSAccessKeyId=TMP.3Kwezq6iCSvB4vPpXaoo2tCon1njEFRjym3Ft1nuhQT3urWpQxyMXYn5P2eBNHQQcyNNAMzCCzm73diuiSVGeAxeCNbp3R&Signature=RFv8lPt1UVD4m%2BeiYG59%2BqncY0E%3D)

Upgrade 首部字段产生作用的Upgrade对象仅限于客户端和邻接服务器。

这回101 Switching Protocols是同意切换，没有响应体。响应头结束，空行之后立即换成新协议，后面接收的数据是新协议报文。如果不同意，正常返回普通响应。

HTTP/2不支持Upgrade升级机制，这个机制只属于HTTP/1.1。

### Via

使用首部字段 Via是为了追踪客户端与服务器之间的请求和响应报文的传输路径。

报文经过代理或网关时，会先在首部字段 Via 中附加该服务器的信息，然后再进行转发。

首部字段Via不仅用于追踪报文的转发，还可避免请求回环的发生。所以必须在经过代理时附加该首部字段内容。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Via.jpg?Expires=1793351213&OSSAccessKeyId=TMP.3Kwezq6iCSvB4vPpXaoo2tCon1njEFRjym3Ft1nuhQT3urWpQxyMXYn5P2eBNHQQcyNNAMzCCzm73diuiSVGeAxeCNbp3R&Signature=sqYr%2FdglwOCycBrI5b1ZpUbUpnI%3D)

上图用例中，在经过代理服务器A时。Via首部附加了“1.0 gw.hackr.jp(Squid/3.1)” 这样的字符串值。行头的1.0是指接收请求的服务器上上应用的HTTP协议版本。

在Via 首部附加服务器信息，也可增加1个新的Via 首部写人服务器信息。

Va 首部是为了追踪传输路径，所以经常会和 TRACB 方法一起使用。比如，代理服务器接收到由 TRACE方法发送过来的请求（其中Max-Forwards:0）时，代理服务器就不能再转发该请求了，这种情况下，代理服务器会将自身的信息附加到Via 首部后，返回该请求的响应。

### Warning

HTTP/1.1 的Warning 首部是从 HTTP/1.0 的响应首部（Retry-Afer）演变过来的。该首部通常会告知用户一些与缓存相关的问题的警告。

例如：

```css
Warning: 113 gw.hackr. jp:8080 "Heuristic expiration" Tue, 03 Jul →
2012 05:09:44 GMT
```

Waring 首部的格式如下。最后的日期时间部分可省略。

```css
Warning：〔警告码］［警告的主机：端口号〕“［警告内容］”（［日期时间］）
```

HTTP/1.1中定义了7种警告。警告码对应的警告内容仅推荐参考。另外，警告码具备扩展性，今后有可能追加新的警告。

HTTP/1.1警告码

| 警告码 | 警告内容 | 说明 |
| --- | --- | --- |
| 110 | Response is stale（响应已过期） | 代理返回已过期的资源 |
| 111 | Revalidation failed（再验证失败） | 代理再验证资源有效性时失败（服务器无法到达等原因） |
| 112 | Disconnection operation（断开连接操作） | 代理与互联网连接被故意切断 |
| 113 | Heuristic expiration（试探性过期） | 响应的使用期超过24小时（有效缓存的设定时间大于24小时的情况下） |
| 199 | Miscellaneous warning（杂项警告 | 任意的警告内容 |
| 214 | Transformation applied（使用了转换） | 代理对内容编码或媒体类型等执行了某些处理时 |
| 299 | Miscellaneous persistent warning（持久杂项警告） | 任意的警告内容 |

## 请求首部字段详解

请求首部字段是从客户端往服务器端发送请求报文中所使用的字段，用于补充请求的附加信息、客户端信息、对响应内容相关的优先级等内容。

### Accept

```css
Accept:text/html,application/xhtml+xml,app1ication/xml ;q=0.9， */*；q=0.8
```

Accept 首部字段可通知服务器，用户代理能够处理的媒体类型及媒体类型的相对优先级。可使用 type/subtype 这种形式，一次指定多种媒体类型。

下面我们试举几个媒体类型的例子。

- 文本文件
  text/html, text/plain, text/css ...
  application/xhtml+xml, application/xml...
- 图片文件
  image/jpeg, image/gif, image/png…
- 视频文件
  video/mpeg, video/quicktime ...
- 应用程序使用的二进制文件
  application/octet-stream, application/ zip…

若想要给显示的媒体类型增加优先级，则使用q=来额外表示权重值，用分号（；）进行分隔。权重值q的范围是0~1（可精确到小数点后3位），且1为最大值。不指定权重q值时，默认权重为 q=1.0。

当服务器提供多种内容时，将会首先返回权重值最高的媒体类型。

### Accept-Charset

```css
Accept-Charset: iso-8859-5, unicode-1-1; q=0.8
```

Accept-Charset 首部字段可用来通知服务器用户代理支持的字符集及字符集的相对优先顺序。另外，可一次性指定多种字符集。与首部字段Accept 相同的是可用权重q值来表示相对优先级。

该首部字段应用于内容协商机制的服务器驱动协商。

### Accept-Encoding

Accept-Encoding 首部字段用来告知服务器用户代理支持的内容编码及内容编码的优先级顺序。可一次性指定多种内容编码。

下面试举出几个内容编码的例子。

- gzIp
  由文件压缩程序 gzip（GNU zijp）生成的编码格式（RFC1952），采用Lempel-Ziv 算法（LZ77）及32位循环冗余校验（Cyclic Redundancy Check，通称 CRC）。
- compress

  由 UNIX 文件压缩程序 compress 生成的编码格式，采用 Lempel-Ziv-Welch 算法 （LZW）。

- deflate

  组合使用 zlib 格式（RFC1950）及由 deflate 压缩算法（RFC1951）生成的编码格式。

- identity

  不执行压缩或不会变化的默认编码格式。


采用权重q值来表示相对优先级，这点与首部字段Accept相同，也可使用星号（ * ）作力通配符，指定任意的编码格式。

### Accept-Language

```css
Accept-Language: zh-cn, zh; =0.7, en-us, en; q=0.3
```

首部字段 Accept-Language用来告知服务器用户代理能够处理的自然语言集（指中文或英文等），以及自然语言集的相对优先级。可一次指定多种自然语言集。

和 Accept首部字段一样，按权重值q来表示相对优先级。

### Authorization

首部字段 Authorization 是用来告知服务器，用户代理的认证信息（证书值）。通常，想要通过服务器认证的用户代理会在接收到返回的401状态码响应后，把首部字段 Authorization 加入请求中。

### Expect

客户端使用首部字段 Expect 来告知服务器，期望出现的某种特定行为。因服务器无法理解客户端的期望作出回应而发生错误时，会这回状态码 417 Expectation Failed。

```css
Expect:100-continue
```

客户端可以利用该首部字段，写明所期望的扩展。虽然HTTP/1.1规范只定义了 100-continue（状态码100 Continue之意）。

等待状态码100响应的客户端在发生请求时，需要指定Expect:100-continue。

### From

首部字段From 用来告知服务器使用用户代理的用户的电子邮件地址。

通常，其使用目的就是了显示搜索引擎等用户代理的负责人的电子邮件联系方式。使用代理时，应尽可能包含 From 首部字段（但可能会因代理不同，将电子邮件地址记录在 User-Agent 首部字段内）。

### Host

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Host.jpg?Expires=1793680712&OSSAccessKeyId=TMP.3KutoW7woLtANgL3pzLDT9sD8xTk31DmE7uFYNKmWSqto1sDVySh8GXbUjM2C99omVqcEhBrevfJ7CkAYaXLoLXqodrupS&Signature=HdBg35b7JTZfVTm6H9ROPB3G%2B54%3D)

```css
Host: www.hackr.jp
```

首部字段 Host会告知服务器，请求的资源所处的互联网主机各和端口号。Host首部字段在 HTTP/1.1 规范内是唯一一个必须被包含在请求内的首部字段。

首部字段 Host 和以单台服务器分配多个域名的虚拟主机的工作机制有很密切的关联，这是首部字段Host必须存在的意义。

请求被发送至服务器时，请求中的主机名会用IP地址直接替换解决。但如果这时，相同的IP地址下部署运行着多个域名，那么服务器就会无法理解究竟是哪个域名对应的请求。因此，就需要使用首部字段Host 来明确指出请求的主机名。若服务器未设定主机名，那直接发送一个空值即可。如下所示

```css
Host:
```

### If-Match

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/If-Match.jpg?Expires=1793679537&OSSAccessKeyId=TMP.3KutoW7woLtANgL3pzLDT9sD8xTk31DmE7uFYNKmWSqto1sDVySh8GXbUjM2C99omVqcEhBrevfJ7CkAYaXLoLXqodrupS&Signature=jGo%2BCyxpD2RhEyn6Wfy8wda4VEk%3D)

形如If-XXX 这种样式的请求首部字段，都可称为条件请求。服务器接收到附带条件的请求后，只有判断指定条件为真时，才会执行请求。

```css
If-Match: "123456"
```

首部字段If-Match，属附带条件之一，它会告知服务器匹配资源所用的实体标记（ETag） 值。这时的服务器无法使用弱 ETag 值。
服务器会比对If-Match 的字段值和资源的ETag 值，仅当两者一致时，才会执行请求。反之，则返回状态路 412 Precondition Failed 的响应。
还可以使用星号（*）指定If-Match的值，。针对这种情况，服务器将会忽略ETag的值，只要资源存在就处理请求。

### If-Modified-Since

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/If-Modified-Since.jpg?Expires=1793680723&OSSAccessKeyId=TMP.3KutoW7woLtANgL3pzLDT9sD8xTk31DmE7uFYNKmWSqto1sDVySh8GXbUjM2C99omVqcEhBrevfJ7CkAYaXLoLXqodrupS&Signature=rVbSKVkUpdyXvT2R4KBshlSqiBA%3D)

```css
If-Modified-Since: Thu, 15 Apr 2004 00:00: 00 GMT
```

首都字段 If-Modified-Since，属附带条件之一：它会告知服务器若If-Modified-Since 字段值早于资源的更新时间，则希望能处理该请求。而在指定If-Modified-Since字段值的日期时间之后，如果请求的资源都没有过更新，则返回状态码 304 Not Modified 的响应。

If-Modified-Since 用于确认代理或客户端拥有的本地资源的有效性。获取资源的更新日期时间，可通过确认首部字段Last-Modified 来确定。

### If-None-Match

首部字段If-None-Match属于附带条件之一。它和首部字段If-Match 作用相反。用于指定 If-None-Match 字段值的实体标记（ETag）值与请求资源的ETag 不一致时，它就告知服务器处理该请求。

在GET 或HEAD 方法中使用首部字段 If-None-Match 可获取最新的资源。因此，这与使用首部字段 If-Modified-Since 时有些类似。

### If-Range

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/If-Range.jpg?Expires=1793680566&OSSAccessKeyId=TMP.3KutoW7woLtANgL3pzLDT9sD8xTk31DmE7uFYNKmWSqto1sDVySh8GXbUjM2C99omVqcEhBrevfJ7CkAYaXLoLXqodrupS&Signature=PkI6xfHl1AsgnEOE8MlCAFjLG8w%3D)

首部字段If-Range属于附带条件之一。它告知服务器若指定的If-Range 字段值（ETaeg 值或者时间）和请求资源的ETag 值或时间相一致时，则作为范围请求处理。反之，则返回全体资源。

### If-Unmodified-Since

```css
If-Unmodified-Since: Thu, 03 Jul 2012 00:00: 00 GMT
```

首部字段If-Unmodified-Since 和首部字段If-Modified-Since 的作用相反。它的作用的是告知服务器，指定的请求资源只有在字段内指定的日期时间之后，本发生更新的情况下，才能处理请求。如果在指定目期时间后发生了更新，则以状态码 412 Precondition Failed 作为响应返回。

### Max-Forwards

```css
Max-Forwards: 10
```

通过TRACE 方法或 OPTIONS方法，发送包含首部字段Max-Forwards 的请求时，该字段以十进制整数形式指定可经过的服务器最大数目。服务器在往下一个服务器转发请求之前，会将 Max-Forwards 的值减1后重新赋值。当服务器接收到 Max-Forwards 值为0 的请求时，则不再进行转发，而是直接返回响应。

### Proxy-Authorization

```css
Proxy-Authorization: Basic dGlwOjkpNLAGfFY5
```

接收到从代理服务器发来的认证质询时，客户端会发送包含首部字段 Proxy-Authorization 的请求，以告知服务器认证所需要的信息。

这个行为是与客户端和服务器之间的HTTP 访问认证相类似的，不同之处在于，认证行为发生在客户端与代理之间，客户端与服务器之间的认证，使用首部字段Aulhorization 可起到相同作用。

### Range

```css
Range: bytes=5001-10000
```

对于只需获取部分资源的范围请求，包含首部字段 Range 即可告知服务器资源的指定范围。上面的示例表示请求获取从第5001 字节至第10000字节的资源。

接收到附带 Range 首部字段请求的服务器，会在处理请求之后返回状态码为206 Partial Content的响应。无法处理该范围请求时，则会返回状态码 200OK 的响应及全部资源。

### Referer

```css
Referer: http://www.hackr.jp/index.htm
```

首部字段 Referer 会告知服务器请求的原始资源的URL。

客户端一般都会发送 Referer 首部字段给服务器。但当直接在浏览器的地址栏输入 URI，或出于安全性的考虑时，也可以不发送该首部字段。

因为原始资源的URI 中的查询字符串可能含有ID 和密码等保密信息，要是写进 Referer 转发给其他服务器，则有可能导致保密信息的泄漏。

### TE

```css
TE: gzip, deflate; 9=0.5
```

首部字段TE 会告知服务器客户端能够处理响应的传输编码方式及相对优先级。它和首部字段 Accept-Encoding 的功能很相像，但是用于传输编码。

首部字段TE 除指定传输编码之外，还可以指定伴随 trailer 字段的分块传输编码的方式。应用后者时，只需把 trailers 赋值给该字段值。

```css
TE: trailers
```

### User-Agent

```css
User-Agent: Mozilla/5.0 (Windows NT 6.1; WOW64; rV: 13. 0) Gecko/→
20100101 Firefox/13.0.1
```

首部字段 User-Agent会将创建请求的浏览器和用户代理名称等信息传达给服务器。

由网络爬虫发起请求时，有可能会在字段内添加爬虫作者的电子邮件地址。此外，如果请求经过代理，那么中间也很可能被添加上代理服务器的名称。

## 响应首部字段

响应首部字段是由服务器端向客户端返回响应报文中所使用的字段，用于补充响应的附加信息、服务器信息，以及对客户端的附加要求等信息。

### Accept-Ranges

```css
Accept-Ranges: bytes
```

首部字段 Accept-Ranges 是用来告知客户端服务器是否能处理范围请求，以指定获取服务器端某个部分的资源。

可指定的字段值有两种，可处理范围请求时指定其为bytes，反之则指定其 none。

### Age

```css
Age:600
```

首部字段 Age能告知客户端，源服务器在多久前创建了响应。字段值的单位为秒。

若创建该响应的服务器是缓存服务器，Age值是指缓存后的响应再次发起认证到认证完成的时间值。代理创建响应时必须加上首部字段Age。

### ETag

首部字段 ETag 能告知客户端实体标识。它是一种可将资源以字符串形式做唯一性标识的方式。服务器会为每份资源分配对应的ETag值。

另外，当资源更新时，ETag 值也需要更新。生成 ETag 值时，并没有统一的算法规则，而仅仅是由服务器来分配。

资源被缓存时，就会被分配唯一性标识。例如，当使用中文版的浏览器访问htrp://www.google.com/时，就会返回中文版对应的资源，而使用英文版的浏览器访问时，则会返回英文版对应的资源。两者的URI是相同的，所以仅凭 URI 指定缓存的资源是相当困难的。若在下载过程中出现连接中断、再连接的情况，都会依照 ETag 值来指定资源。

**强 ETag 值和弱 ETag值**

ETag 中有强ETag 值和弱 ETag 值之分。

- 强 ETag值

  强ETag 值，不论实体发生多么细微的变化都会改变其值。

    ```css
    ETag: "usagi-1234"
    ```

- 弱ETag值

  弱 ETag 值只用于提示资源是否相同。只有资源发生了根本改变，产生差异时才会改变ETag值。这时，会在字段值最开始处的附加“W/”。

    ```css
    ETag： W/"usagi-1234"
    ```


### Location

```css
Location: http:// www.usagidesign.jp/sample.html
```

使用首部字段Location可以将响应接收方引导至某个与请求URI位置不同的资源。

基本上，该字段会配合3xx：Redirection的响应，提供重定向的URI。

几乎所有的浏览器在接收到包含首部字段Location的响应后，都会强制性地尝试对已提示的重定向资源的访问。

### Proxy-Authenticate

```css
Proxy-Authenticate: Basic realm="Usagidesign Auth"
```

首部字段 Proxy-Authenticate 会把由代理服务器所要求的认证信息发送给客户端。

它与客户端和服务器之间的 HTTP访问认证的行为相似，不同之处在于其认证行为是在客户端与代理之间进行的。而客户端与服务器之间进行认证时，首部字段WWW-Authorization 有着相同的作用。

### Retry-After

```css
Retry-After:120
```

首部字段 Retry-After告知客户端应该在多久之后再次发送请求。主要配合状态码 503 Service Unavailable，或3xx Redirect响应一起使用。

字段值可以指定为具体的日期时间（Wed，04 Jul 2012 06:34.23GMT 等格式），也可以是创建响应后的秒数。

### Server

```css
Server: Apache/2.2.17 (Unix)
```

首部字段 Server告知客户端当前服务器上安装的 HTTP 服务器应用程序的信息。不单单会标出服务器上的软件应用名称，还有可能包括版本号和安装时启用的可选项。

```css
Server: Apache/2.2.6 (Unix) PHP/5.2.5
```

### Vary

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Vary.jpg?Expires=1793687812&OSSAccessKeyId=TMP.3KutoW7woLtANgL3pzLDT9sD8xTk31DmE7uFYNKmWSqto1sDVySh8GXbUjM2C99omVqcEhBrevfJ7CkAYaXLoLXqodrupS&Signature=AsoMIQDW7aI2W1QXTQx%2B3Gz5XAQ%3D)

```css
Vary: Accept-Language
```

首部字段Vary 可对缓存进行控制。源服务器会向代理服务器传达关于本地缓存使用方法的命令。

从代理服务器接收到源服务器返回包含 Vary 指定项的响应之后，若再要进行缓存，仅对请求中含有相同 Vary 指定首部字段的请求返回缓存。即使对相同资源发起请求，但由于 Vary指定的首部字段不相同，因此必须要从源服务器重新获取资源。

### WWW-Authenticate

```css
WWW-Authenticate:Basic realm="Usagidesign Auth"
```

首都字段 WWW-Authenticate用于Http访问认证。他会告知客户端用于访问请求URI所指定资源的认证方案（Basic或是Digest）和带参数提示的质询。状态码401 Unauthorized响应中，肯定带有首部字段WWW-Authenticate。

## 实体首部字段

实体首部字段是包含在请求报文和响应报文中的实体部分所使用的首部，用于补充内容的更新时间等与实体相关的信息。

### Allow

```css
Allow: GET, HEAD
```

首部字段Allow 用于通知客户端能够支持 Request-URI 指定资源的所有 HTTP 方法。当服务器接收到不支持的 HTTP 方法时，会以状态码405 Method Not Allowed 作为响应返回。与此同时，还会把所有能支持的HTTP 方法写人首部字段 Allow 后返回。

### Content-Encoding

```css
Content-Encoding: gzip
```

首部字段 Content-Encoding 会告知客户端服务器对实体的主体部分选用的内容编码方式。内容编码是指在不丢失实体信息的前提下所进行的压缩。

主要采用以下4种内容编码的方式。

- gzip
- compress
- deflate
- identity

### Content-Language

```css
Content-Language: zh-CN
```

首部字段 Content-Language会告知客户端，实体主体使用的自然语言（指中文或英文等语言）。

### Content-Length

```css
Content-Length:15000
```

首部字段Content-Length 表明了实体主体部分的大小（单位是宇节）。对实体主体进行内容编码传输时，不能再使用 Content-Length首部字段。由于实体主体大小的计算方法略微复杂，所以在此不再展开。

### Content-Location

```css
Content-Location: http://www.hackr.jp/index-ja.html
```

首部字段 Content-Locafion 给出与报文主体部分相对应的 URI。和首部字段Location 不同，Content-Location 表示的是报文主体返回资源对应的URI。

比如，对于使用首部字段 Accept-Language 的服务器驱动型请求，当返回的页面内容与实际请求的对象不同时，首部字段 Content-Location 内会写明URI。（访问http://www.hackr.jip/ 返回的对象却是http:/www.hackr.jip/index-ja.html 等类似情况）

### Content-MD5

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Content-MD5.jpg?Expires=1793688397&OSSAccessKeyId=TMP.3KutoW7woLtANgL3pzLDT9sD8xTk31DmE7uFYNKmWSqto1sDVySh8GXbUjM2C99omVqcEhBrevfJ7CkAYaXLoLXqodrupS&Signature=4YFmpaUisRBsZQdeuUDBRBGnp1M%3D)

```css
Content-MD5 : OGFkZDUWNGVhNGY3N2M×MDIwZmQ4NTBmY2IyTY==
```

首部字段Content-MD5是一串由MD5算法生成的值，其目的在于检查报文主体在传输过程中是否保持完整。以及确认传输到达。

对报文主体执行MD5算法获得的128位二进制数，再通过Base64编码后将结果写入Content- MD5字段值。由于HTTP首部无法记录二机制值，所以要通过 Base64编码处理。为确认保报文的有效性，作为接收方的客户端会对报文主体再执行一次相同的MD5算法，计算出的值与字段值作比较后，即可判断出报文主体的准确性。

采用这种方法，对内容上的偶发性改变是无从查证的，也无法检测出恶意纂改。其中一个原因在于，内容如果能够被篡改，那么同时意味着Content-MDS也可重新计算然后被篡改。所以处在接收阶段的客户端是无法意识到报文主体以及首部字段 Content-MID5 是已经被篡改过的。

### Content-Range

```css
Content-Range: bytes 5001-10000/10000
```

针对范围请求，返回响应时使用的首部字段 Content-Range，能告知客户端作为响应返回的实体的哪个部分符合范围请求。字段值以字节为单位，表示当前发送部分及整个实体大小。

### Content-Type

```css
Content-Type: text/html; charset=UTF-8
```

首部字段 Content-Type说明了实体主体内对象的媒体类型。和首部字段 Accept一样，字段值用 type/subtype 形式赋值。

### Expires

```css
Expires: Wed, 04 Jul 2012 08:26:05 GMI
```

首部字段 Expires会将资源失效的日期告知客户端。缓存服务器在接收到含有首部字段Expires的响应后，会以缓存来应答请求，在Expires字段值指定的时间之前，响应的副本会一直被保存。当超过指定的时间后，缓存服务器在请求发送过来时，会转向服务器请求资源。

源服务器不希望缓存服务器对资源缓存时，最好Expires字段内写入与首部字段Date相同的时间值。

但是，但首部字段Cache- Control有指定max-age指令时，比起首部字段Expires,会优先处理max-age指令，但是如果是Http/1.0则优先处理Expires。

### Last-Modified

```css
Last-Modified: Wed, 23 May 2012 09:59:55 GMT
```

首部字段Last-Modified 指明资源最终修改的时间。一般来说，这个值就是 Request-URI 指定资源被修改的时间。但类似使用CGI 脚本进行动态数据处理时，该值有可能会变成数据最终修改时的时间。

## 为Cookie 服务的首部字段

管理服务器与客户端之间状态的 Cookie，虽然没有被编入标准化HTTP/1.1的RFC2616中，但在 Web 网站方面得到了广泛的应用。

Cookie的工作机制是用户识别及状态管理。Web 网站为了管理用户的状态会通过 Web浏览器，把一些数据临时写入用户的计算机内，接着当用户访网该 Web网站时，可通过通信方式取回之前存放的Cookie。

调用Cookie时，由于可校验Cookie 的有效期，以及发送方的域、路径，协议等信息，所以正规发布的Cookie 内的数据不会因来自其他web 站点和攻击者的攻击而泄露。

至2013年5月，Cookie 的规格标准文档有以下4种

- 由网景公司颁布的规格标准
  网景通信公司设计并开发了Cookie，并制定相关的规格标准。1994年前后，Cookie 正式应用在网景浏览器中。目前最为普及的Cookie 方式也是以此为基准的。
- RFC2109

  某企业尝试以独立技术对 Cookie 规格进行标准化统筹。原本的意图是想和网景公司制定的标准交互应用，可惜发生了微妙的差异。现在该标准已淡出了人们的视线。

- RFC2965

  为终结 Intemet Explorer 浏览器与 Netscape Navigator 的标准差异而导致的浏览器战争，RFC2965内定义了新的HTTP 首部 Set-Cookie2 和 Cookie2。可事实上，它们几乎没怎么投入使用。

- RFC6265

  将网景公司制定的标准作为业界事实标准，重新定义 Cookie 标准后的产物。


目前使用最广泛的 Cookie 标准却不是RFC中定义的任何一个。而是在网景公司制定的标准上进行扩展后的产物。

下面的表格内列举了与Cookie 有关的首部字段

**为 Cookie 服务的首部字段**

| 首部字段名 | 说明 | 首部类型 |
| --- | --- | --- |
| Set-Cookie | 开始状态管理所使用的Cookie信息 | 响应首部字段 |
| Cookie | 服务器接收到的Cookie 信息 | 请求首部字段 |

### Set-Cookie

```css
Set-Cookie: status=enable; expires-Tue, 05 Jul 2011 07:26:31 GMI; =>
 path=/; domain= hackr. jp;
```

当服务器准备开始管理客户端的状态时，会事先告知各种信息。

下面的表格列举了 Set-Cookie 的字段值。

| 属性 | 说明 |
| --- | --- |
| NAME=VALUE | 赋予 Cookie的名称和其值（必需项） |
| expires=DATE | Cookie的有效期（若不明确指定则默认为浏览器关闭前为止） |
| path=PATH | 将服务器上的文件目录作为Cookie 的适用对象（若不指定则默认文档所在的文件目录） |
| domain=域名 | 作为Cookie适用对象的域名（若不指定则默认为创建Cooke的服务器的域名） |
| Secure | 仅在HTTPS安全通信时才会发送Cookie |
| HttpOnly | 加以限制，使Cookie 不能被JavaScript 脚本访问 |

#### Cookie的expires 属性

Cookie的expires 属性指定浏览器可发送Cookie的有效期。

当省略 expires 属性时，其有效期仅限于维持浏览器会话（Session）时间段内。这通常限于浏览器应用程序被关闭之前。

另外，一旦Cookie 从服务器端发送至客户端，服务器端就不存在可以显式删除 Cookie的方法。但可通过覆盖已过期的Cookie，实现对客户端 Cookie 的实质性删除操作。

#### Cookie的path 属性

Cookie 的path 属性可用于限制指定Cookie 的发送范围的文件目录。不过另有办法可避开这项限制，看来对其作安全机制的效果不能抱有期待。

#### Cookie的domain 属性

通过Cookie的domain 属性指定的域名可做到与结尾匹配一致。比如，当指定 example.com 后，除example.com以外，www.example.com或www2.example.com 等都可以发送 Cookie。

因此，除了针对具体指定的多个域名发送 Cookie 之外，不指定domain 属性显得更安全。

#### Cookie的secure 属性

Cookie 的secure属性用于限制Web 页面仅在 HTTPS 安全连接时，才可以发送 Cookie。

发送 Cookie 时，指定 secure属性的方法如下所示。

```css
Set-Cookie: name=value; secure
```

以上例于仅当在https: //www.example.com（HTTPS）安全连接利情况下才会进行 Cookie的回收。也就是说，即使域名相同，http://www.example.com  (HTTP)也不会发生 Cookie 回收行为。

当省略 secure 属性时，不论 HTTP 还是HTTPS，都会对Cookie选行回收。

#### Cookie的HttpOnly 属性

Cookie的HttpOnly 属性是 Cookie 的扩展功能，它使 JavaScrijpt脚本无法获得Cookie。其主要目的为防止跨站脚本攻击（Cross-site scripting,XSS）对 Cookie的信息窃取。

发送指定 HttpOnly 属性的Cookie 的方法如下所示。

```css
Set-Cookie: name=value; Httponly
```

通过上述设置，通常从 Web 页面内还可以对 Cookie 进行读取操作。但使用 JavaScript的 document.cookie 就无法读取附加 HttpOnly 属性后的Cookie的内容了。因此，也就无法在XSS 中利用 JavaScript 劫持Cookie了。

另外顺带一提，该扩展并非是为了防止XSS而开发的。

### Cookie

```css
Cookie: status=enable
```

首部字段Cookie会告知服务器，当客户端想获得HTTP状态管理支持时，就会在请求中包含从服务器接收到的Cookie。接收到多个Cookie时，同样可以以多个Cookie的形式发送。

## 其他首部字段

HTTP首部字段是可以自行扩展的。所以在Web 服务器和浏览器的应用上，会出现各种非标准的首部字段。

接下来，我们就一些最为常用的首部字段进行说明。

- X-Frame-Options
- X-XSS-Protection
- DNT
- PЗP

### X-Frame-Options

```css
X-Frame-Options: DENY
```

首部字段X-Frame-Options 属于 HTTP 响应首部，用于控制网站内容在其他Web 网站的 Frame标签内的显示问题。其主要目的是为了防止点击劫持（clickjacking）攻击。

首部字段 X-Frame-Options 有以下两个可指定的字段值。

- DENY：拒绝
- SAMEORIGIN：仅同源域名下的页面（Top-level-browsing-context）匹配时许可。（比如，当指定 http://hackrjp/sample.html 页面为SAMEORIGIN 时，那么 hackr.jp上所有页面的 frame 都被允许可加载该页面，而 example.com 等其他域名的页面就不行了）

能在所有的 Web 服务器端预先设定好X-Frame-Opions 字段值是最理想的状态。

### X-XSS-Protection

```css
X-XSS-Protection: 1
```

首部字段X-XSS-Protection 属于 HTTP 响应首部，它是针对跨站脚本攻击（XSS）的一种对策，用于控制浏览器XSS防护机制的开关。

首部字段X-XSS-Protection 可指定的字段值如下。

- 0：将XSS 过滤设置成无效状态
- 1：将XSS 过滤设置成有效状态

### DNT

```css
DNT:1
```

首部字段DNT属于HTTP请求首部，其中DNT是Do Not Track的简称，意为拒绝个人信息被收集，是表示拒绝被精准广告追踪的一种方法。

首部字段 DNT 可指定的字段值如下。

- 0：同意被追踪
- 1：拒绝被追踪

由于首部字段 DNT的功能具备有效性，所以 Web 服务器需要对DNT做对应的支持。

### PЗP

```css
P3P: CP="CAO DSP LAW CURa ADMa DEVa TAIa PSAa PSDa =>
IVAa IVDa OUR BUS IND UNI COM NAV INT"
```

首部字段P3P 属于 HTTP响应首部，通过利用 P3P（The Platform for Privacy Preferences，在线隐私偏好平台）技术，可以让 Web 网站上的个人隐私变成一种仅供程序可理解的形式，以达到保护用户隐私的的。

要进行 P3P 的设定，需按以下操作步骤进行。
步骤1：创建 P3P隐私
步骤2：创建P3P 隐私对照文件后，保存命名在/w3c/p3p.xml
步骤 3：从P3P 隐私中新建 Compact policies 后，输出到 HTTP 响应中

<aside>
<img src="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" alt="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" width="40px" />

**协议中对 X-前缀的废除**

在 HTTP等多种协议中，通过给非标准参数加上前缀X-，来区别于标准参数，并使那些非标准的参数作为扩展变成可能。但是这种简单粗暴的做法有百害而无一益，因此在“RFC 6648 - Deprecating the "X-" Prefixand Similar Constructs in Application Protocols”中提议停止该做法。
然而，对已经在使用中的X-前缀来说，不应该要求其变更。

</aside>

# 确保Web安全的HTTPS

## HTTP的缺点

- 通信使用明文（不加密），内容可能会被窃听
- 不验证通信方的身份，因此有可能遭遇伪装
- 无法证明报文的完整性，所以有可能已遭篡改

这些问题不仅在HTTP上出现，其他未加密的协议中也会存在这类问题。

## 通信使用明文可能会被窃听

由于 HTTP 本身不具备加密的功能，所以也无法做到对通信整体（使用HTTP协议通信的请求和响应的内容）进行加密。即，HTTP文使用明文（指未经过加密的报文）方式发送。

### **TCP/IP是可能被窃听的网络**

如果要问为什么通信时不加密是一个缺点，这是因为，按TCP/IP协议族的工作机制，通信内容在所有的通信线路上都有可能遭到窥视。

所谓互联网，是由能连通到全世界的网络组成的。无论世界哪个角落的服务器在和客户端通信时，在此通信线路上的某些网络设备、光缆、计算机等都不可能是个人的私有物，所以不排除某个环节中会恶意窥视行为。

即使已经过加密处理的通信，也会被窥视到通信内容，这点和未加密的通信是相同的。只是说如果通信经过加密，就有可能让人无法破解报文信息的含义，但加密处理后的报文信息本身还是会被看到的。

窃听相同段上的通信并非难事。只需要收集在互联网上流动的数据包（帧）就行了。对于收集来的数据包的解析工作，可交给那些抓包或嗅探器工具。

### 加密处理防止被窃听

在目前大家正在研究的如何防止窃听保护信息的几种对策中，最为普及的就是加密技术。

加密的对象可以有这么几个

- 通信的加密
- 内容的加密

#### 通信的加密

一种方式就是将通信加密。HTTP 协议中没有加密机制，但可以通过和 SSL （Secure Socket Layer，安全套接层）或 TLS（Transport Layer Security，安全传输层协议）的组合使用加密HTTP的通信内容。

用SSL 建立安全通信线路之后，就可以在这条线路上进行HTTP通信了。与SSL 组合使用的 HTP 被称为 HTTPS （HTTP Secure，超文本传输安全协议）或HTTP over SSL。

#### 内容的加密

还有一种将参与通信的内容本身加密的方式。由于HTTP协议中没有加密机制，那么就对HTTP 协议传输的内容本身加密。即把 HTTP报文里所含的内容进行加密处理。

在这种情况下，客户端需要对 HTTP报文进行加密处理后再发送请求。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E5%86%85%E5%AE%B9%E7%9A%84%E5%8A%A0%E5%AF%86.jpg?Expires=1793779847&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=BXPM30mdzmh92%2BdQWqwEferIfxo%3D)

为了做到有效的内容加密，前提是要求客户端和服务器同时具备加密和解密机制。主要应用在 Web 服务中。有一点必须引起注意，由于该方式不同于 SSL或 TLS 将整个通信线路加密处理，所以内容仍有被篡改的风险。

## 不验证通信方的身份就可能遭遇伪装

在HTTP 协议通信时，由于不存在确认通信方的处理步骤、任何人都可以发起请求。另外。服务器只要收收到消求，不管对方是谁都会返回一个响应（但也仅限于发送端的IP地址和端口号没有被Web服务器设定限制访问的前提下）。

HTTP协议的实现本身非常简单，不论是谁发送过来的请求都会返回响应，因此不确认通信方，会存在以下各种隐患。

- 无法确定请求发送至目标的Web 服务器是否是按真实意图返回响应的那台服务器。有可能是已伪装的Web 服务器。
- 无法确定响应返回到的客户端是否是按真实意图接收响应的那个客户端。有可能是已伪装的客户端。
- 无法确定正在通信的对方是否具备访问权限。因为某些Web服务器上保存着重要的信息，只想发给特定用户通信的权限。
- 无法判定请求是来自何方、出自谁手。
- 即使是无意义的请求也会照单全收。无法阻止海量请求下的DoS攻击（Denial of Service，拒绝服务攻击)。

### 查明对手的证书

虽然使用 HTTP 协议无法确定通信方、但如果使用SSL则可以。SSL 不仅提供加密处理，而且还使用了一种被称为证书的手段，可用于确定通信方。

证书由值得信任的第三方机构颁发，用以证明服务器和客户端是实际存在的。另外，伪造证书从技术角度来说是异常困难的一件事。所以只要能够确认通信方（服务器或客户端）持有的证书，即可判断通信方的真实意图。

通过使用证书，以证明通信方就是意料中的服务器。这对使用者个人来讲，也减少了个人信息泄露的危险性。

另外，客户端持有证书即可完成个人身份的确认，也可用于对Web网站的认证环节。

## 无法证明报文完整性，可能已遭纂改

所谓完整性是指信息的准确度。若无法证明其完整性，通常也意味着无法判断信息是否正确。

### 接收到的内容可能有误

由于HTTP协议无法证明通信的报文完整性，因此，在请求或响应送出之后直到对方接收之前的这段时间内，即使请求或响应的内容遭到篡改，也没有办法获悉。

请求或响应在传输途中，遭攻击者拦截并篡改内容的变击为中间人攻击 （Man-in the-Middle attack, MITM)。

### 如何防止篡改

虽然有使用HTTP协议确定报文完整性的方法，但事实上并不便捷、可靠。其中常用的是MID5和SHA-1 等散列值校验的方法，以及用来确认文件的数字签名方法。

提供文件下载服务的 Web 网站也会提供相应的以 PGP（Pretty Good Privacy，完美隐私）创建的数字签名及 MD5算法生成的散列值。PGP是用来证明创建文件的数字签名，MDS是由单向函数生成的散列值。

不论使用哪一种方法，都需要操纵客户端的用户本人亲自检查验证下载的文件是否就是原来服务器上的文件。浏览器无法自动帮用户检查。

## HTTP+加密+认证+完整性保护 =HTTPS

我们把添加了加密及认证机制的 HTTP 称为HTTPS。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/HTTPS.jpg?Expires=1793780678&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=9itcqQEexCjwIGAt4gFl6m4B0Jk%3D)

### HTTPS是身披SSL外壳的HTTP

HTTPS并非是应用层的一种新协议。只是HTTP 通信接口部分用SSL和 TLS协议代替而已。

通常，HTTP直接和 TCP通信。当使用SSL时，则演变成先和SSL 通信，再由SSL和 TCP通信了。简言之，所谓HTTPS，其实就是身披 SSL 协议这层外壳的HTTP。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/HTTP%2BSSL.jpg?Expires=1793780973&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=dglZYooOJrkcs4AwTnma%2BJkgIVY%3D)

在采用SSL后，HTTP 就拥有了 HTTPS 的加密、证书和完整性保护这些功能。

SSL 是独立于HTTP的协议，所以不光是HTTP协议，其他运行在应用层的SMTP 和Telnet等协议均可配合SSL协议使用。可以说SSL是当今世界上应用最为广泛的网络安全技术。

### 相互交换密钥的公开密钥加密技术

SSL和种叫做公开密钥加密的加密处理方式。

近代的加密方法中加密算法是公开的，而密钥却是保密的。通过这种方式得以保持加密方法的安全性。

加密和解密都会用到密钥。没有密钥就无法对密码解密，反过来说，任何人只要持有密钥就能解密了。如果密钥被攻击者获得，那加也就失去了意义。

#### 共享密钥加密以及它的困境

加密和解密同用一个密钥的方式称为其享密钥加密，也被叫做对称密钥加密。

以共享密钥方式加密时必须将密钥也发给对方。可究竟怎样才能安全地转交？在互联网上转发密钥时，如果通信被监听那么密钥就可会落入攻击者之手，同时也就失去了加密的意义。另外还得设法安全地保管接收到的密钥。

#### 使用两把密钥的公开密钥加密

公开密钥加密方式很好地解決了其享密钥加蜜的困难。

公开密钥加密使用一对非对私的密钥，一把叫做私有密钥，另一把叫做公开密钥。私有密钥
不能让其他任何人知道，而公开密钥则可以随意发布，任何人都可以获得。

使用公开密钥加密方式，发送密文的一方使用对方的公开密钥进行加密处理。对方收到被加密的信息后，再使用自己的私有密钥进行解密。利用这种方式，不需要发送用来解密的私有密钥，也不必担心密钥被攻击者窃听而盗走。

另外，要想根据密文和公开密钥，恢复到信息原文是异常困难的，因为解密过程就是在对离散对数进行求值，这并非轻而易举就能办到。退一步讲，如果能对一个非常大的整数做到快速地因式分解，那么密码破解还是存在希望的。但就目前的技术来看是不太现实的。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E5%85%AC%E5%BC%80%E5%AF%86%E9%92%A5%E5%8A%A0%E5%AF%86.jpg?Expires=1793781264&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=oCrgXuwB2Blp3jj5OKOCp2LN3kY%3D)

公开密钥和私有密钥是配对的一套密钥。

#### HTTPS采用混合加密机制

HTTPS 采用共享密钥加密和公开密钥加密两者并用的混合加密机制。但公开密钥加密与共享密钥加密相比，其处理速度要慢。

所以应充分利用两者各自的优势，将多种方法组合起来用于通信。在交换密钥环节使用公开密钥加密方式，之后的建立通信交换报文阶段则使用共享密钥加密方式。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E6%B7%B7%E5%90%88%E5%8A%A0%E5%AF%86%E6%9C%BA%E5%88%B6.jpg?Expires=1793781532&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=t4iZx7ttEtRjZNG%2B%2BfAD%2F5feI9k%3D)

①使用公开密钥加密方式安全地交换在稍后的共享密钥加密中要使用的密钥

②确保交换的密钥是安全的前提下，使用共享密钥加密方式进行通信

### 证明公开密钥正确性的证书

公开密钥加密方式还是存在一些问题。那就是无法证明公开密钥本身就是货真价实的公开密钥。

为了解决上述问题，可以使用由数字证书认证机构（CA,Certificate Authority ）和其相关机关颁发的公开密钥证书。

数字证书认证机构处于客户端与服务器双方都可信赖的第三方机构的立场上。威瑞信（VeriSign）就是其中一家非常有名的数字证书认证机构。

我们来介绍一下数字证书认证机构的业务流程。首先，服务器的运营人员向数字证书认证机构提出公开密钥的申请。数字证书认证机构在判明提出申请者的身份之后，会对已申请的公开密钥做数字签名，然后分配这个已签名的公开密钥，并将该公开密钥放入公钥证书后绑定在一起。

服务器会将这份由数字证书认证机构颁发的公钥证书发送给客户端，以进行公开密钥加密方式通信。公钥证书也可叫做数字证书或直接称为证书。

接到证书的客户端可使用数字证书认证机构的公开密钥，对那张证书上的数字签名进行验证，一旦验证通过，客户端便可明确两件事：一，证书来自真实有效的数字证书认证机构。二，服务器的公开密钥是值得信赖的。

此处认证机关的公开密钥必须安全地转交给客户端。使用通信方式时，如何安全转交是一件很困难的事，因此，多数浏览器开发商发布版本时，会事先在内部植入常用认证机关的公开密钥。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%AF%81%E4%B9%A6%E9%AA%8C%E8%AF%81.jpg?Expires=1793781863&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=JEM4H6uVpeEMWAs0nE2whytO1pk%3D)

数字证书认证机构的公开密钥已事先植入到浏览器里了

①服务器把自己的公开密钥登录至数字证书认证机构

②数字证书认证机构用自己的私有密钥对服务器的公开密钥进行数字签名以创建公钥证书

③客户端拿到服务器的公钥证书后，使用数字证书认证机构的公开密钥，向数字证书认证机构验证公钥证书上的数字签名，以确认服务器的公开密钥的真实性

④使用服务器的公开密钥对报文加密后发送

⑤服务器用私有密钥对报文解密

### 可证明组织真实性的 EV SSL证书

证书的一个作用是用来证明作为通信一方的服务器是否规范、另一个作用是可确认对方服务器背后运营的企业是否真实存在。拥有该特性的证书就是 EV SSL 证书（Extended Validation SSL Certificate）。

EV SSL 证书是基于国际标准的认证指导方针颁发的证书，其严格规定了对运营组织是否真实的确认方针，因此，通过认证的Web网站能够获得更高的认可度。

### 用以确认客户端的客户端证书

HTTPS中还可以使用客户端证书。以客户端证书进行客户端认证，证明服务器正在通信的对方始终是预料之内的客户端，其作用跟服务器证书如出一辙。

但客户端证书仍存在几处问题点。其中的一个问题点是证书的获取及发布。

想获取证书时，用户得自行安装客户端证书。但由于客户端证书是要付费购买的，且每张证书对应到每位用户也就意味着需支付和用户数对等的费用。另外。要让知现层次不同的用户们自行安装证书，这件事本身也充满了各种挑战。

现状是，安全性极高的认证机构可颁发容户端证书但仅用于特殊用途的业务。比如那些可支撑客户端证书支出费用的业务。（比如网银）。

### 认证机构信誉第一

SSL 机制中介入认证机构之所以可行，是因为建立在其信用绝对可靠这一大前提下的。

然而，2011年7月，荷兰的一家名叫 DigiNotar 的认证机构曾遭黑客不法入侵，颁布了google.com 和 twitter.com 等网站的伪造证书事件。这一事件从根本上撼动了 SSL 的可信度。

因为伪造证书上有正规认证机构的数字签名，所以浏览器会判定该证书是正当的。当伪造的证书被用做服务器伪装之时，用户根本无法察觉到。

虽然存在可将证书无效化的证书吊销列表（Certificate RevocationList, CRL）机制，以及从客户端删除根证书颁发机构（Root CertificateAuthority, RCA）的对策，但是距离生效还需要一段时间，而在这段时间内，到底会有多少用户的利益蒙受损失就不得而知了。

### 由自认证机构颁发的证书称为自签名证书

如果使用 OpenSSL 这套开源程序，每个人都可以构建一套属于自已的认证机构，从而自己给自己颁发服务器证书。但该服务器证书在互联网上不可作为证书使用，似乎没什么帮助。

独立构建的认证机构叫做自认证机构，由自认证机构颁发的“无用”证书也被戏称为自签名证书。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E8%87%AA%E7%AD%BE%E5%90%8D%E8%AF%81%E4%B9%A6.jpg?Expires=1793784010&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=J%2B7roSZ19deDPDq23hHp%2BegCjig%3D)

浏览器访问该服务器时，会显示“无法确认连接安全性”或，“该网站的安全证书存在问题”等警告消息。

由自认证机构颁发的服务器证书之所以不起作用，是因为它无法消除伪装的可能性。

### 中级认证机构的证书可能会变成自认证证书

多数浏览器内预先已植人备受信赖的认证机构的证书，但也有一小部分浏览器会植入中级认证机构的证书。

对于中级认证机构颁发的服务器证书，某些浏览器会以正规的证书来对待，可有的浏览器会当作自签名证书。

## HTTPS 的安全通信机制

为了更好地理解 HTTPS，我们来观察一下 HTTPS的通信步骤。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/HTTPS%E9%80%9A%E4%BF%A1%E6%AD%A5%E9%AA%A4.jpg?Expires=1793784123&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=1jbSjqKv2UuVdznjYLfVr76OY28%3D)

**步骤1：**

客户端通过发送 Client Hello报文开始SSL通信，报文中包含客户端支持的SSL的指定版本、加密组件列表（所使用的加密算法及密钥长度）。

**步骤2：**

服务器可进行 SSL 通信时，会以 Server Hello报文作为应答。和客户端一样，在报文中包含 SSL版本以及加密组件。服务器的加密组件内容是从接收到的客户端加密组件内筛选出来的。

**步骤 3**：

之后服务器发送 Certificate报文。报文中包含公开密钥证书。

**步骤4**：

最后服务器发送 Server Hello Done报文通知客户端，最初阶段的 SSL 握手协商部分结束。

**步骤 5：**

SSL 第一次握手结束之后，客户端以 Client Key Exchange报文作回应。报文中包含通信加密中使用的一种被称为Pre-master secret 的随机密码串。该报文已用步骤3中的公开密钥进行加密。

**步骤 6：**

接着客户端继续发送 Change Cipher Spec 报文。该报文会提示服务器，在此报文之后的通信会采用 Pre-master secret密钥加密。

**步骤 7：**

客户端发送 Finished报文。该报文包含连接至今全部报文的整体校验值。这次握手协商是否能够成功，要以服务器是否能够正确解密该报文作为判定标准。

**步骤 8：**

服务器同样发送 Change Cipher Spec 报文。

**步骤 9：**

服务器同样发送 Finished 报文。

**步骤 10：**

服务器和客户端的 Finished 报文交换完毕之后，SSL 连接就算建立完成。当然，通信会受到SSL.的保护。从此处开始进行应用层协议的通信，即发送 HTTP 请求。

**步骤 11**：

应用层协议通信，即发送 HTTP 响应。

**步骤 12**：

最后由客户端断开连接。断开连接时，发送close_notify报文。上图做了一些省略，这步之后再发送TCP FIN报文来关闭与TCP的通信。

在以上流程中，应用层发送数据时会附加一种叫做 MAC的报文摘要。MAC能够查知报文是否遭到篡改，从而保护报文的完整性。

## SSL和TLS

HTTPS使用SSL和TLS这两个协议。

SSL技术最初是由浏览器网景通信公司率先倡导的、开发过SSL3.0之商、前的版本。目前主导权已裝移到IETF （Internet Engineering Task Force, Internet 工程任务组）的手中。

IETF 以 SSL3.0为基准，后又制定了TLS1.0、TLS1.1和TLS1.2。TSL 是以SSL为原型开发的协议，有时会统一称该协议为SSL。当前主流的版本是 SSL3.0和 TLS1.0。

由于SSL1.0协议在设计之初被发现出了问题，就没有实际投人使用。SSL2.0 也被发现存在问题，所以很多浏览器直接废除了成出议版本。

## SSL速度慢吗

HTTPS 也存在一些问题，那就是当使用SSL 时，它的处理速度会变慢。

SSL 的慢分两种。一种是指通信慢。另一种是指由于大量消耗CPU及内存等资源，导致处理速度变慢。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/SSL%E9%80%9F%E5%BA%A6%E6%85%A2.jpg?Expires=1793784843&OSSAccessKeyId=TMP.3KxDU1gqVeJrF9uRBBzZuEtczrUaCMx8kvD19dC9Nw66osLaTLccpPR9jwqaCxqrrrhpoHTstFM9JcqE7BmYUpa2cWhye3&Signature=TtMzgKGkjelQ1hoMcmmr8Ozj6gs%3D)

另一点是 SSL必须进行加密处理。在服务器和客户端都需要进行加密和解密的运算处理。因此从结果上讲，比起 HTTP会更多地消耗服务器和客户端的硬件资源，导致负载增强。

针对速度变慢这一问题，并没有根本性的解决方案，我们会使用SSL 加速器这种（专用服务器）硬件来改善该问题。该硬件为 SSL 通信专用硬件，相对软件来讲，能够提高数倍SSL的计算速度。仅在 SSL处理时发挥SSL 加速器的功效，以分担负载。

# 确认访问认证身份的认证

## 何为认证

计算机本身无法判断坐在显示器前的使用者的身份。进一步说，也无法确认网络的那头究竟有谁。可见，为了弄清究竟是谁在访问服务器，就得让对方的客户端自报家门。

可是，就算正在访问服务器的对方声称自己是 ueno，身份是否属实这点却也无从谈起。为确认ueno本人是否真的具有访间系统的权限，就需要核对“登录者本人才知道的信息”、“登录者本人才会有的信息”

核对的信息通常是指以下这些。

- 密码：只有本人才会知道的字符串信息。
- 动态令牌：仅限本人持有的设备内显示的一次性密码。
- 数字证书：仅限本人（终端）持有的信息。
- 生物认证：指纹和虹膜等本人的生理信息。
- IC 卡等：仅限本人持有的信息。

即便对方是假冒的用户，只要能通过用户验证，那么计算机就会默认是出自本人的行为。

## HTTP使用的认证方式

HTTP/1.1使用的认证方式如下所示。

- BASIC认证（基本认证）
- DIGEST认证（摘要认证）
- SSL客户端认证
- FormBase 认证（基于表单认证）

此外，还有Windows统一认证（Keberos认证、NTLM 认证）

### BASIC认证

BASIC认证（基本认证）是从 HTTP/1.0就定义的认证方式。即便是现在仍有一部分的网站会使用这种认证方式。是Web 服务器与通信客户端之间进行的认证方式。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/BASIC%E8%AE%A4%E8%AF%81%E6%A6%82%E8%A6%81.jpg?Expires=1793951254&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=QZTkf6nm92Eqdt9bheda1F6bCpw%3D)

**步骤1：**

当请求的资源需要BASIC认证时，服务器会随状态的401 Authorization Required，返回带 WWW-Authenticate 首部字段的响应。该字段内包含认证的方式（BASIC）及Request-URI 安全域字符串（realm）。

<aside>
<img src="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" alt="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" width="40px" />

realm安全域字符串是服务器给受保护目录起的名字，用来区分不同登录区域，提示用户该用哪套密码。

</aside>

**步骤2：**

接收到状态码401的客户端为了通过BASIC认证，需要将用户ID及密码发送给服务器。发送的字符串 诶荣是由用户ID 和密码构成，两者中间以冒号（：）连接后，再经过Base64编码处理。把这串字符串写人首部字段 Authorization 后，发送请求。

当用户代理为浏览器时，用户仅需输人用户ID 和密码即可，之后，浏览器会自动完成到 Base64编码的转换工作。

**步骤3:**

接收到包含首部字段 Authorization 请求的服务器，会对认证信息的正确性进行验证。如验证通过，则返回一条包含Request-URI 资源的响应。

BASIC认证虽然采用Base64编码方式，但这不是加密处理。不需要任何的加信息即可对其解码。换言之，由于明文解码后就是用户ID和密码，在HTTP 等非加密通信的线路上进行BASIC认证的过程中。

另外，除此之外想再进行一次BASIC认证时，一般的浏览器却无法实现认证注销操作，这也是问题之一。

BASIC认证使用上不够便捷灵活，且达不到多数Web 网站期望的安全性等级，因此它并不常用。

### DIGEST 认证

为弥补 BASIC认证存在的弱点，从HTTP/1.1 起就有了 DIGEST认证。DIGEST 认证同样使用质询/响应的方式，不会像 BASIC认证那样直接发送明文密码。.

所谓质询响应方式是指，一开始一方会先发送认证要求给另一方。接着使用从另一方那接收到的质询码计算生成响应码。最后将响应码返回给对方进行认证的方式。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/DIGEST%E8%B4%A8%E8%AF%A2%E7%A0%81.jpg?Expires=1793952073&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=1aS8QkivDcW3Hg2ByfL3Ky2s3IU%3D)

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/DIGEST%E8%AE%A4%E8%AF%81%E6%AD%A5%E9%AA%A4.jpg?Expires=1793952086&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=%2Fx9BzIjQt6Sn%2BglNDwuQtgRhSvM%3D)

因为发送给对方的只是响应摘要及由质询码产生的计算结果，所以比起BASIC 认证，密码泄露的可能性就降低了。

**步骤1**：

请求需认证的资源时，服务器会随着状态码401 AuthoizaionRequired，返回带 WWW-Authenticate 首部字段的响应。该字段内包含质问响应方式认证所需的临时质询码 （随机数，nonce）。

首部字段WWW-Authenticate 内必须包含 realm 和 nonce这两个字段的信息。客户端就是依靠向服务器回送这所个值进行认证的。

nonce 是一种每次随返回的401响应生成的任意随机字符串,该字符串通常推荐由Base64编码的十六进制数的组成形式，但实际内容依赖服务器的具体实现。

**步骤2**：

接收到401状态码的客户端，返回的响应中包含DIGEST认证必须的首部字段 Authorization 信息。

首部字段 Authorization 内必须包含 username、realm、nonce、uri 和 response的字段信息。其中，realm 和 nonce就是之前从服务器接收到的响应中的字段。

username 是 realm 限定范围内可进行认证的用户名。

uri （digest-uri）即 Request-URI的值，但考虑到经代理转发后 Request-URI 的值可能被修改，因此事先会复制副本保存在uri 内。

response 也可叫做 Request-Digest，存放经过 MID5 运算后的密码宁符串，形成响应码。

**步骤3:**

接收到包含首部字段 Authorization 请求的服务器，会确认认证信息的正确性。认证通过后则返回包含 Request-URI资源的响应。

并且这时会在首部字段 Authentication-Info 写人一些认证成功的相关信息。

DIGEST认证提供了高于 BASIC认证的安全等级，但是和HTTPS的客户端认证相比仍旧很弱。DIGEST 认证提供防止密码被窃听的保护机制，但并不存在防止用户伪装的保护机制。

DIGEST认证和 BASIC认证一样，使用上不那么便捷灵活，且仍达不到多数web 网站对高度安全等级的追求标准。因此它的适用范围也有所受限。

### SSL 客户端认证

从使用用户ID 和密码的认证方式方面来讲，只要二者的内容正确，即可认证是本人的行为。但如果用户ID和密码被盗，就很可能被第三者冒充。利用SSL客户端认证则可以避免该情况的发生。

SSL客户端认证是借由 HTTPS 的客户端证书定成认证的方式。

#### SSL 客户端认证的认证步骤

为达到SSL客户端认证的目的，需要事先将客户端证书分发给客户端，且客户端必须安装此证书。

**步骤 1：**

接收到需要认证资源的请求，服务器会发送Certificate Request报文，要求客户端提供客户端证书。

**步骤 2：**

用户选择将发送的客户端证书后，客户端会把客户端正书信息以 Client Certificate 报文方式发送给服务器。

**步骤3：**

服务器验证客户端证书验证通过后方可领取证书内容客户端的公开密钥，然后开始HTTPS 加密通信。

#### SSL 客户端认证采用双因素认证

在多数情况下，SSL 客户端认证不会仅依靠证书完成认证，一般会和基于表单认证组合形成一种双因素认证来使用。

所谓双因素认证就是指，认证过程中不仅需要密码这一个因素，还需要申请认证者提供其他持有信息，从而作为另一不因素，与其组合使用的认证方式。

换言之，第一个认证因素的SSL客户端证书用来认证客户端进算机，另一个认证因素的密码则用来确定这是用户本人的行为。

通过双因素认证后，就可以确认是用户本人正在使用匹配正确的计算机访问服务器。

#### SSL 客户端认证必要的费用

使用SSL 客户端认证需要用到客户端证书。而客户端证书需要支付一定费用才能使用。

这里提到的费用是指，从认证机构购买客户端证书的费用，以及服务器运营者为保证自己搭建的认证机构安全运营所产生的费用。

### 基于表单认证

基于表单的认证方法并不是在HTTP 协议中定义的。客户端会向服务器上的 Web 应用程序发送登录信息，按登录信息的验证结果认证。

根据 web 应用程序的实际安装，提供的用户界面及认证方式也各不相同。

多数情况下，输入已事先登录的用户ID（通常是任意字符串或邮件地址）和密码等登录信息后，发送给Web 应用程序，基于认证结果来决定认证是否成功。

#### 认证多半为基于表单认证

由于使用上的便利性及安全性问题，HTTP 协议标准提供的BASIC认证和DIGEST 认证几乎不怎么使用。另外，SSL 客户端认证虽然具有高度的安全等级，但因为导入及维持费用等问题，还尚未普及。

比如SSH和FTP协议，服务器与客户端之间的认证是合乎标准规范的，并且满足了最基本的功能需求上的安全使用级别，因此这些协议的认证可以拿来直接使用。但是对于Web网站的认证功能，能够满足其安全使用级别的标准规范并不存在，所以只好使用由 web 应用程序各自实现基于表单的认证方式。

## Session管理及 Cookie 应用

基于表单认证本身是通过服务器端的 Web 应用，将客户端发送过来的用户 ID和密码与之前登录过的信息做匹配来进行认证的。

但鉴于HTTP是无状态协议，之前已认证成功的用户状态无法通过协议层面保存下来。即，无法实现状态管理，因此即使当该用户下一次继续访问，也无法区分他与其他的用户。于是我们会使用Cookie 来管理Session，以弥补HTTP协议中不存在的状态管理功能。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Cookie%E7%9A%84%E7%AE%A1%E7%90%86.jpg?Expires=1793953525&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=4HRm%2BqmOsuGPyD0KOkPJ76BqzyE%3D)

**步骤1：**

客户端把用户 ID 和密码等登录信息放入报文的实体部分，通常是以POST方法把请求发送给服务器。而这时，会使用HTTPS通信来进行 HTML 表单画面的显示和用户输入数据的发送。

**步骤 2：**

服务器会发放用以识别用户的 Session ID。.通过验证从客户端发送过来的登录信息进行身份认证，然后把用户的认证状态与 Session ID 绑定后记录在服务器端。

向客户端返回响应时，会在首部字段 Set-Cookie内写入Session ID。

你可以把 Session ID 想象成一种用以区分不同用户的等位号。然而，如果 Session ID 被第三方盗走，对方就可以伪装成你的身份进行恶意操作了。因此必须防止 Session ID 被盜，或被猜出。为了做到这点，Session ID 应使用难以推测的字符串，且服务器端也需要进行有效期的管理，保证其安全性。

另外，为减轻跨站脚本攻击（XSS）造成的损失，建议事先在 Cookie 内加上 httponly 属性。

**步骤3:**

客户端接收到从服务器端发来的 Session ID 后，会将其作为Cookie保存在本地。下次向服务器发送请求时，浏览器会自动发送 Cookie，所以 Session ID 也随之发送到服务器。

服务器端可通过验证接收到的 Session ID 识别用户和其认证状态。

另外，不仅基于表单认证的登录信息及认证过程都无标准化的方法，服务器端应如何保存用户提交的密码等登录信息等也没有标准化。

通常，一种安全的保存方法是，先利用给密码加盐的方式增加额外信息，再使用散列函数计算出散列值后保存。

<aside>
<img src="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" alt="notion://custom_emoji/19c730da-fe04-817d-bf7c-000344138acd/409730da-fe04-8101-a74a-007ab14eecde" width="40px" />

加盐其实就是由服务器随机生成的一个字符事、串，但是要保证长度足够长，并且是真正随机生成的。

</aside>

# 基于HTTP的功能追加协议

## HTTP 的瓶颈

在 Faccbook和Twiter等SNS 网站上，几乎能够实时观察到海量用户公开发布的内容，这也是一种乐趣。当几百、几千万的用户发布内容时，web网站为了保存这些新增内容，在很短的时间内就会资生大配的内容更新。

为了尽可能实时地显示这些更新的内容，服务器上一有内容更新。就需要直接把那些内容反馈到客户端的界面上。虽然看起来挺简单的，但HTTP 却无法妥善地处理好这项任务。

使用 HTTP 协议探知服务器上是否有内容更新，就必须频繁地从客户端到服务器端进行确认。如果服务器上没有内容更新，那么就会产生徒劳的通信。

若想在现有Web 实现所需的功能，以下这些HTTP标准就会成为**瓶颈**。

- 一条连接上只可发送一个请求。
- 请求只能从客户端开始。客户端不可以接收除响应以外的指令。
- 请求/响应首部未经压缩就发送。首部信息越多延迟越大。
- 发送冗长的首部。每次互相发送相同的首部造成的浪费较多。
- 可任意选择数据压缩格式。非强制压缩发送。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/%E4%BB%A5%E5%89%8D%E7%9A%84HTTP%E9%80%9A%E4%BF%A1.jpg?Expires=1793954072&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=cV7CgAXJ32Ys1%2BTiAfh1KIU1rMA%3D)

Google 在2010年发布了 SPDY，其开发目标旨在解决 HTTP 的性能瓶颈，缩短 Web 页面的加载时间（20%）。

## Ajax 的解决方法

Aiax （ Aynchronous JavaScript and XML，一步JavaScript与XML技术）是一种有效利用 JavaScript 和 DOM（文档对象模型）的操作，以达到局部 web页面替换加载的异步通信手段。

和以前的同步通信相比，由于它只更新一部分页画，响应中传输的数据量会因此而减少，这一优点显而易见。

Ajax 的核心技术是名为 XMLHttpRequest 的API，通过 JavaScript脚本语言的调用就能和服务器进行 HTTP通信。借由这种手段，就能从已加载完毕的 web 页面上发起请求，只更新局部页面。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Ajax%E9%80%9A%E4%BF%A1.jpg?Expires=1793954533&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=bNRVvGPxEN4DcN176zWxaeupSiw%3D)

而利用 Ajax实时地从服务器获取内容，有可能会导致大量请求产生。另外，Ajax仍未解决 HTTP 协议本身存在的问题。

## Comet 的解决方法

一且服务器端有内容更新了，Comet 个会让请求等待，而是直接给客户端返回响应。这是一种通过延迟应答，模拟实现服务器端向客户端推送的功能。

通常，眼务器端接收到请求，在处理完毕后就会立即返回响应，但为了实现推送功能，Comet会先将响应置于挂起状态，当服务器端有内容更新时，再返回该响应。因此，服务器端一旦有更新，就可以立即反馈给客户端。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/Comet%E9%80%9A%E4%BF%A1.jpg?Expires=1793955421&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=ES%2BY4qIfBLl8E8e96VUVJ7I5B1k%3D)

内容上虽然可以做到实时更新，但为了保留响应，一次连接的持续时间也变长了。期间，为了维持连接会消耗更多的资源。另外，Comet也仍未解决 HTTP协议本身存在的问题。

## SPDY 的设计与功能

陆续出现的 Ajax 和 Comet 等提高易用性的技术，一定程度上使HTTP 得到了改善，但HTTP 协议本身的限制也令人有些束手无策。为了进行根本性的改善，需要有一些协议层面上的改动。

SPDY 没有完金改写HTTP协议，而是在 TCP/IP 的应用层与传输层之间通过新加会话层的形式运作。同时，考虑到安全性问题，SPDY规定通信中使用 SSL。

SPDY 以会话层的形式加入，控制对数据的流动，但还是采用HTTP 建立通信连接。因此，可照常使用 HTTP 的GET 和POST等方法、Cookie 以及 HTTP 报文等。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/SPDY%E7%9A%84%E8%AE%BE%E8%AE%A1.jpg?Expires=1793956511&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=MKRKZWcC67Yyj5CPhzFhRTsQQUU%3D)

使用 SPDY 后，HTTP 协议额外获得以下功能。

- 多路复用流

  通过单一的TCP连接，可以无限制处理多个HTTP消求，所有请求的处理都在一条TCP 连接上完成，因此 TCP 的处理效率得到提高。

- 赋予请求优先级

  SPDY不仅可以无限制地并发处理请求，还可以给请求逐个分配优先级顺序。这样主要是为了在发送多个请求时，解决因带宽低而导致响应变慢的问题。

- 压缩HTTP首部

  压缩HTTP 请求和响应的首部。这样一来，通信产生的数据包数量和发送的字节数就更少了。

- 推送功能

  支持服务器主动向客户端推送数据的功能。这样，服务器可直接发送数据，而不必等待客户端的请求。

- 服务器提示功能

  服务器可以主动提示客户端请求所需的资源。由于在客户端发现资源之前就可以获知资源的存在，因此在资源已缓存等情况下，可以避免发送不必要的请求。


希望使用SPDY时，Web 的内容端不必做什么特别改动，而Web浏览器及 Web 服务器都要为对应 SPDY做出一定程度上的改动。

因为SPDY 基本上只是将单个域名（IP地址）的通信多路复用，所以当一个 web 网站上使用多个域名下的资源，改善效果就会受到限制。

SPDY 的确是一种可有效消除 HTTP瓶颈的技术，但很多Web 网站存在的问题并非仅仅是由 HTTP 瓶颈所导致。对Web 本身的速度提升，还应该从其他可细致钻研的地方入手，比如改善 Web 内容的编写方式等。

## 使用浏览器进行全双工通信的 Websooket

利用Ajax和Comet技术进行通信可以提井 Web的浏览速度。但问题在于通信若使用 HTTP 协议，就无法例底解決瓶颈问题。WebSocket网络技术正是 解决这些问题而实现的一套新协议及 API。

当时筹划将 WebSocket作为HTML5标准的一部分，而现在它逐渐变成了独立的协议标准。WebSocket 通信协议在2011年12月11日，被 RFC 6455-The WebSocket Protocol 定标准。

### WebSocket 的设计与功能

WebSocket，即 Web 浏览器与 Web 服务器之间全双工通信标准。其中，WebSocket 协议由 IETF 定标准，WebSocket API 由 W3C定为标准。仍在开发中的 WebSocket 技术主要是了解决 Ajax 和 Comet里XMLHttpRequest 附带的缺陷所引起的问题。

### WebSocket 协议

一旦 Web 服务器与客户端之间建立起 WebSocket 协议的通信连接，之后所有的通信都依靠这个专用协议进行。通信过程中可互相发送JSON、XML、HITIML或图片等任意格式的数据。

由于是建立在HTTP基础上的协议，因此连接的发起方仍是客户端，而一旦确立 Websocket 通信连接，不论服务器还是客户端，任意方都可直接向对方发送报文。

### WebSocket 协议的主要特点

- 推送功能

  支持由服务器向客户端推送数据的推送功能。这样，服务器可直接发送数据，而不必等待客户端的请求。

- 减少通信量

  只要建立起WebSocket连接，就希望一直保持连接状态。和HTTTP相比，不但每次连接时的总开销减少，而且由于 WebSocket 的首部信息很小，通信量也相应减少了。


为了实现 WebSocket 通信，在 HTTP连接建立之后，需要完成一次“握手”的步骤。

**握手•请求**

为了实现 WebSocket 通信，需要用到 HTTP的Upgrade 首部字段，告知服务器通信协议发生改变，以达到握手的目的。

```css
GET /chat HTTP/1.1
Host: server. example.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Origin: http://example.com
Sec-WebSocket-Protocol: chat, superchat
Sec-WebSocket-Version: 13
```

Sec-WebSocket-Key 字段内记录着握手过程中必不可少的键值。

Sec-WebSocket-Protocol 字段内记录使用的子协议。

子协议按 WebSocket协议标准在连接分开使用时，定义那些连接的名称。

**握手 •响应**

对于之前的请求，返回状态码 101 Switching Protocols 的响应。

```css
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMB¡TxaQ9kYGzzhZRbK+xОо=
Sec-WebSocket-Protocol: chat
```

Sec WebSocket-Accept的字段值是由握手请求中的Sec-WebSocket-Key的字段值生成的。

成功握手确立WebSocket连接之后，通信时不再使用HTTP数据帧，而采用WebSocket独立的数据帧。

JavaScript可调用“The WebSocket API”额、内提供的WebSocket程序接口，以实现WebSocket协议下全双工通信。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/WebSocket%E9%80%9A%E4%BF%A1.jpg?Expires=1793956528&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=WdCmRxpsmIoWDT52OkhdOz6Fz1I%3D)

以下为调用WebSocket API，每50ms发送一次数据的示例。

```css
var socket= new WebSocket('ws://game.example.com:12010.updates');
socket.onopen = function
	set Interval (function () {
		if（socket.bufferedAmount == 0）
			socket.send （getUpdateData （））；
		},
	}
};
```

## 期盼已久的 HTTP/2.0

目前主流的HTTP/1.1标准，自1999年发布的RFC2616之后再未进行过改订。SPDY 和WebSocket 等技术纷纷出现，很难断言 HTTP/1.1仍是适用于当下的Web 的协议。

负责互联网技术标准的 IETF（Internet Engineering Task Force，互联网工程任务组）创立 httpbis工作组，其目标是推进下一代HTTP。

HTTP/2.0在2014年11月实现标准化。

**HTTP/2.0 的特点**

HTTP/2.0的目标是改善用户在使用web 时的速度体验。

由于基本上都会先通过 HTTP/1.1 与TCP 连接，现在我们以下面的这些协议为基础，探讨一下它们的实现方法。

- SPDY
- HTTP Speed + Mobility
- Network-Friendly HTTP Upgrade

HTTP Speed + Mobility 由微软公司起草，是用于改善并提高移动端通信时的通信速度和性能的标准。它建立在 Google公司提出的SPDY 与 WebSocket 的基础之上。

Network-Friendly HTTP Uperade主要是在移动端通信时改善HTTP性能的标准。

### HTTP/2.0的7项技术及讨论

HTTP/2.0 围绕着主要的7项技术进行讨论，现阶段大都倾向于采用以下协议的技术。

| 压缩 | SPDY、Friendly |
| --- | --- |
| 多路复用 | SPDY |
| TLS义务 | Speed + Mobility |
| 协商 | Speed + Mobility、Friendly |
| 客户端拉曳（Client Pull）/服务器推送( Server Push) | Speed + Mobility |
| 流量控制 | SPDY |
| WebSocket | Speed + Mobility |

注意：HTTP Speed + Mobility 简写为 Speed + Mobility, Network-Friendly HTTP Upgrade
简写为 Friendly。

## Web 服务器管理文件的 WebDAV

WebDAV (Web-based Distributed Authoring and Versioning, 基于万维网的分布式创作和版本控制）是一个可对web 服务器上的内容直接进行文件复制、编辑等操作的分布式文件系统。它作为扩展HTTP/1.1的协议定义在 RFC4918。

除了创建、删除文件等基本功能，它还具备文件创建者管理、文件编辑过程中禁止基他用户内容覆益的加锁功能，以及对文件内容修改的版本控制功能。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/WebDAV.jpg?Expires=1793957194&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=YW8CJ9pi2nCIANnbvxYN8WsEvp4%3D)

使用 HTTP/1.1 的PUT 方法和DELETE 方法，就可以对Web 服务器上的文件进行创建和删除操作。可是出于安全性及便捷性等考虑，般不使用。

### 扩展 HTTP/1.1的WebDAV

针对服务器上的资源，WebDAV 新增加了一些概念，如下所示。

![](https://yyxkay.oss-cn-hangzhou.aliyuncs.com/lab/WebDAV%E6%89%A9%E5%B1%95%E7%9A%84%E6%A6%82%E5%BF%B5.jpg?Expires=1793957206&OSSAccessKeyId=TMP.3KyPsA2vcEey7Sa8DbPLEiLSAddeKjNJkKN7HnvtkdfNhcujPir8ZeCqSk9YvcmatJyEpLaSxPBQ6ZtxQQZwJASvUNuPeG&Signature=aqLdcHfVMpR06uZqIzHKCW7IzoU%3D)

集合（Colection）：是一种统一管理多个资源的解念。以集合为单位可进行各种操作。也可实现类似集合的集合这样的叠加。
资源（Resource）：把文件或集合称为资源。
属性（Property）：定义资源的属性。定义以“名称=值” 的格式执行 。
锁（Lock）：把文件设置成无法编辑状态。多人同时编辑时，可防止在同一时间进行内容写入。

### WebDAV 内新增的方法及状态码

WebDAV为实现远程文件管理，向HTTP/1.1 中追加了以下这些方法。

PROPFIND：获取属性

PROPPATCH ：修改属性

MKCOL：创建集合

COPY：复制资源及属性

MOVE：移动资源

LOCK：资源加锁

UNLOCK：资源解锁

为配合扩展的方法，状态码也随之扩展。

102 Processing：可正常处理请求，但目前是处理中状态

207 Multi-Status：存在多种状态

422 Unprocessible Entity ：格式正确，内容有误

423 Locked：资源已被加锁

424 Falled Dependency：处理与某请求关联的请求失败，因此不再维持依赖关系

507 Insufficient Storage: 保存空间不足

## 为何HTTP 协议受众如此广泛

使用 HTTP的系统和软件占了绝大多数。这有着诸多原因，其中与企业或组织的防火墙设定有着莫大的关系。

防火墙的基本功能就是禁止非指定的协议和端口号的数据包通过。因此如果使用新协议或端口号则必须修改防火墙设置。

互联网上，使用率最高的当属Web。不管是否具备访问 FTP 和SSH的权限，一般公司都会开放对 Web的访问。Web 是基于 HTTP 协议运作的，因此在构建 Web服务器或访问 Web 站点时，需事先设置防火墙HTTP（80/tcp）和 HTTPS（443/tcp）的权限。
许