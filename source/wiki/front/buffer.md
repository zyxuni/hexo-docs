---
title: Buffer
collection:
  profile: wiki
  id: front
permalink: wiki/front/buffer
---

# Buffer(缓冲器)

1. 概念

   Buffer是一个类似于宿主的对象，用于表示固定长度的字节序列。

   Buffer本质是一段内存空间，专门用来处理二进制数据。

2. 特点

   Buffer大小固定且无法调整

   Buffer性能较好，可以直接对计算机内存进行操作

   每个元素的大小为1字节（byte）


## Buffer的创建

1. alloc  创建的Buffer会对每一个二进制清零
2. allocUnsafe 创建的Buffer不会对每一个二进制清零，可能有内存空间遗留的内存数据
3. from会对数组进行转换

```css
// 1. alloc
let buf = Buffer.alloc(10);

// 2. allocUnsafe
let buf_2 = Buffer.allocUnsafe(100);

// 3. from
let buf_3 = Buffer.from('hello');
let buf_4 = Buffer.from([105，108，111，118，101，121，111，117]);
```

## Buffer的读取

```css
let buf_4 = Buffer.from([105, 108, 111, 118, 101, 121, 111, 117]);
console.log(buf_4.toString()); // iloveyou
console.log(buf_4[0]); // 105
console.log(buf_4); // <Buffer 69 6c 6f 76 65 79 6f 75>
buf_4[0] = 95;
console.log(buf_4);// <Buffer 5f 6c 6f 76 65 79 6f 75>
```

## Buffer的溢出

舍弃高位数字（超过8位的舍弃）

```css
let buf_5 = Buffer.from('hello');
buf_5[0] = 361; // 舍弃高位数字（超过8位的舍弃） 00001 0110 1001=> 0110 1001 换成16进制是69
console.log(buf_5); // <Buffer 69 65 6c 6c 6f>
```

## Buffer的中文

```css
let buf_6 = Buffer.from('你好'); // 一个中文是3个字节
console.log(buf_6); // <Buffer e4 bd a0 e5 a5 bd>
```