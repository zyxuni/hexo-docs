---
title: http学习
collection:
profile: wiki
id: front
permalink: wiki/front/http
---     

## 获取请求中的url

1.通过引入url模块

```jsx
const http = require("http");
const url = require('url')

const server = http.createServer((request, response) => {
	console.log(request.url); // /search?key=1231
	const res = url.parse(request.url); // 
	// console.log(res);
	/**
	 *  {
		protocol: null,
		slashes: null,
		auth: null,
		host: null,
		port: null,
		hostname: null,
		hash: null,
		search: '?key=1231&name=222',
		query: [Object: null prototype] { key: '1231', name: '222' },
		pathname: '/search',
		path: '/search?key=1231&name=222',
		href: '/search?key=1231&name=222'
	}
	 */

	const resObj = url.parse(request.url, true);  // 第二个参数是让query返回为对象
	console.log(resObj);
	/**
	 * {
			protocol: null,
			slashes: null,
			auth: null,
			host: null,
			port: null,
			hostname: null,
			hash: null,
			search: '?key=1231&name=222',
			query: [Object: null prototype] { key: '1231', name: '222' },
			pathname: '/search',
			path: '/search?key=1231&name=222',
			href: '/search?key=1231&name=222'
		}
	 */
	
	response.end('htl');
	
});
server.listen(9000, () => {
	console.log('服务已经启动...');
	
})
```

2.通过new URL

```css
const http = require("http");

const server = http.createServer((request, response) => {
	console.log('request.ur',request.url); // /search?key=1231
	const url = new URL(request.url,'http://127.0.0.1:9000')
	// console.log(url);
	/***
	 * {
		href: 'http://127.0.0.1:9000/search?key=1231&name=222',
		origin: 'http://127.0.0.1:9000',
		protocol: 'http:',
		username: '',
		password: '',
		host: '127.0.0.1:9000',
		hostname: '127.0.0.1',
		port: '9000',
		pathname: '/search',
		search: '?key=1231&name=222',
		searchParams: URLSearchParams { 'key' => '1231', 'name' => '222' },
		hash: ''
	}
	 */
	console.log(url.searchParams.get('key')); // 1231
	
	response.end('htl');
	
});
server.listen(9000, () => {
	console.log('服务已经启动...');
	
})
```

## 设置响应头

多个相同的键值以数组的形式创建

```css
const http = require("http");

const server = http.createServer((request, response) => {
	response.setHeader('content-type','text/html;charset=utf-8')
	response.setHeader('test', [11, 22]);// 多个相同的键值以数组的形式创建
	response.end('hello world)
	
});
server.listen(9000, () => {
	console.log('服务已经启动...');

})
```

## 设置响应内容

write可以多次写，一般使用write后end中都传入空，否则end的内容会自动拼接到write后面的。

```css
const server = http.createServer((request, response) => {
	response.setHeader('content-type','text/html;charset=utf-8')
	response.setHeader('test', [11, 22]);// 多个相同的键值以数组的形式创建
	response.write('32432');
	response.write('32432');
	response.end()
	
});
server.listen(9000, () => {
	console.log('服务已经启动...');

})
```