---
title: 区域拖拽
permalink: notes/directive/dialogDrag/
description: 区域拖拽
date: 2026-12-24 00:00:00
collection:
  profile: notebook
  id: directive
tags:
  - 自定义指令
---

## 功能描述
自定义区域拖拽指令 dialogDrag
在指令容器中拖拽
## 引用方式
```vue
<template>
	   <div ref="lifeCycleWindow" class="custom life-cycle-body" v-if="showLifeCycle" v-dialogDrag="{
      DragButton: '.life-cycle-window-header',
      DragVindow: '.life-cycle-window',
      custom: true
    }">
      <div class="life-cycle-window">
        <div class="life-cycle-window-header">
         标题
        </div>
        <div class="life-cycle-window-body" v-loading="lifeCycleLoading">
          内容
        </div>
      </div>
    </div>
</template>
```
## props
| 参数          | 说明                                                         | 类型    | 默认值 |
| ------------- | ------------------------------------------------------------ | ------- | ------ |
| DragButton    | 拖拽的按钮，或者拖拽鼠标的元素，move                         | String  | ''     |
| DragVindow    | 拖拽的主窗口,可以和DragButton是同一个                        | String  | ''     |
| DragContainer | 允许拖拽的范围，默认body                                     | String  | ''     |
| custom        | 初始自定义位置，默认为true,居中                              | Boolean | true   |
| isScale       | 是否根据屏幕宽度缩放 因为有的元素是在#app 下的，会根据媒体查询进行缩放 直接挂在在body的要为false | Boolean | false  |



## 指令代码
```js
import Vue from 'vue';
/*
* v-dialogDrag="{
        DragButton: '.window-header', 拖拽的按钮，或者拖拽鼠标的元素，move
        DragVindow: '.window', 拖拽的主窗口
        DragContainer: '.move-con', 拖拽元素的移动区域，默认为body
        custom: true 自定义，true的话默认移动区域（DragContainer）内居中显示
        isScale:false, 是否根据屏幕宽度缩放 因为有的元素是在#app 下的，会根据媒体查询进行缩放 直接挂在在body的要为false
      }"
*/
// dialogDrag.js

// 使用 WeakMap 存储清理函数，避免内存泄漏
const cleanupMap = new WeakMap();

Vue.directive('dialogDrag', {
  inserted(el, binding) {
    // 使用 nextTick 确保 DOM 完全更新后再执行
    Vue.nextTick(() => {
      // 没有规定默认移动窗口的时候，默认使用body作为窗口
      let bodyEl = document.body;
      if (binding.value.DragContainer) {
        bodyEl = el.closest(binding.value.DragContainer) || document.body;
      }
      const isScale = binding.value.isScale || false;
      // 移动区域可视宽度
      let screenWidth = bodyEl.offsetWidth;
      // 移动区域可视高度
      let screenHeight = bodyEl.offsetHeight;
      // 移动区域距离可视区域左侧的距离
      let containerLeft = bodyEl.getBoundingClientRect().left;
      // 移动区域距离可视区域顶部的距离
      let containerTop = bodyEl.getBoundingClientRect().top;
      let scale = 1;
      if (isScale) {
        if (document.body.offsetWidth >= 1367 && document.body.offsetWidth <= 1441) {
          scale = 0.9;
        } else if (document.body.offsetWidth <= 1366 && document.body.offsetWidth >= 667) {
          scale = 0.85;
        } else {
          scale = 1;
        }
      }

      // 拖拽窗口 DragVindow
      let DragVindow = el.querySelector(binding.value.DragVindow);
      // 以下两个判断是为了找到元素，也可以不需要
      if (!DragVindow) {
        DragVindow = el.closest(binding.value.DragVindow);
      }
      if (!DragVindow) {
        DragVindow = document.querySelector(binding.value.DragVindow);
      }

      // 确保元素存在且已渲染
      if (!DragVindow) {
        return;
      }

      const dragDomWidth = DragVindow.offsetWidth; // 对话框宽度
      const dragDomheight = DragVindow.offsetHeight; // 对话框高度

      // 拖拽按钮
      let DragButton = el.querySelector(binding.value.DragButton);
      if (!DragButton) {
        DragButton = el.closest(binding.value.DragButton);
      }
      if (!DragButton) {
        DragButton = document.querySelector(binding.value.DragButton);
      }

      if (!DragButton) {
        return;
      }

      DragButton.style.cssText += ';cursor:move;';

      // 如果是自定义组件 设置窗口默认居中
      if (binding.value.custom && dragDomWidth > 0 && dragDomheight > 0) {
        const [left, top] = [
          ((screenWidth - dragDomWidth) / 2) + containerLeft,
          ((screenHeight - dragDomheight) / 2) + containerTop
        ];
        DragVindow.style.cssText += `;left:${left}px;top:${top}px;`;
      }

      // 获取元素的left或者top属性
      // eslint-disable-next-line func-names
      const sty = (function () {
        if (window.document.currentStyle) {
          return (dom, attr) => dom.currentStyle[attr];
        }
        return (dom, attr) => getComputedStyle(dom, false)[attr];
      }());

      // 检查元素是否在视图外，如果在外面则重新居中
      const checkAndReposition = () => {
        const currentLeft = parseFloat(sty(DragVindow, 'left').replace(/px/g, '') || 0);
        const currentTop = parseFloat(sty(DragVindow, 'top').replace(/px/g, '') || 0);
        const currentDragDomWidth = DragVindow.offsetWidth;
        const currentDragDomHeight = DragVindow.offsetHeight;

        // 检查是否在视图外
        const isOutside = currentLeft < containerLeft ||
                         currentLeft + currentDragDomWidth > containerLeft + screenWidth ||
                         currentTop < containerTop ||
                         currentTop + currentDragDomHeight > containerTop + screenHeight;

        if (isOutside) {
          // 重新居中
          const [left, top] = [
            ((screenWidth - currentDragDomWidth) / 2) + containerLeft,
            ((screenHeight - currentDragDomHeight) / 2) + containerTop
          ];
          DragVindow.style.cssText += `;left:${left}px;top:${top}px;`;
        }
      };

      // 监听窗口resize事件
      const handleResize = () => {
        // 重新获取移动区域信息
        if (binding.value.DragContainer) {
          bodyEl = el.closest(binding.value.DragContainer) || document.body;
        }
        if (isScale) {
          if (document.body.offsetWidth >= 1367 && document.body.offsetWidth <= 1441) {
            scale = 0.9;
          } else if (document.body.offsetWidth <= 1366 && document.body.offsetWidth >= 667) {
            scale = 0.85;
          } else {
            scale = 1;
          }
        }
        screenWidth = bodyEl.clientWidth;
        screenHeight = bodyEl.clientHeight;
        containerLeft = bodyEl.getBoundingClientRect().left;
        containerTop = bodyEl.getBoundingClientRect().top;

        // 检查并重新定位元素
        checkAndReposition();
      };

      // 添加resize监听器
      window.addEventListener('resize', handleResize);

      // 按下鼠标处理事件
      DragButton.onmousedown = (e) => {
        el.setAttribute('data-flag', false);
        const firstTime = new Date().getTime();
        // 鼠标按下，计算当前元素距离可视区的距离 也就是鼠标的按下时候的起点位置
        const disX = (e.clientX / scale) - DragVindow.offsetLeft;
        const disY = (e.clientY / scale) - DragVindow.offsetTop;

        // 重新获取当前元素尺寸，防止窗口大小变化
        const currentDragDomWidth = DragVindow.offsetWidth;
        const currentDragDomHeight = DragVindow.offsetHeight;

        // 元素left的最大值、最小值 最小值等于移动区域距离页面的距离 最大值等于移动区域的宽度减去移动元素的宽度加上移动区域距离页面的距离
        const minDragDomLeft = containerLeft;
        const maxDragDomLeft = Math.floor(((screenWidth / scale) - currentDragDomWidth) + containerLeft);


        const minDragDomTop = containerTop;
        const maxDragDomTop = Math.floor(((screenHeight / scale) - currentDragDomHeight) + containerTop);

        // 记录移动前的初始left 只尝试了px，未尝试%
        // const styL = DragVindow.getBoundingClientRect().left - DragVindow.offsetLeft;
        // const styT = DragVindow.getBoundingClientRect().top - DragVindow.offsetTop;
        // eslint-disable-next-line no-shadow
        document.onmousemove = (e) => {
          // 通过事件委托，计算鼠标移动的时候，移动元素的left值
          // 考虑缩放比例，参考 drag.js 的实现
          let left = ((e.clientX / scale) - disX);
          let top = ((e.clientY / scale) - disY);

          // 边界处理 left必须位于最小值和最大值之内
          if (left < minDragDomLeft) {
            left = minDragDomLeft;
          } else if (left > maxDragDomLeft) {
            left = maxDragDomLeft;
          }

          if (top < minDragDomTop) {
            top = minDragDomTop;
          } else if (top > maxDragDomTop) {
            top = maxDragDomTop;
          }
          // 设置当前元素
          DragVindow.style.cssText += `;left:${left}px;top:${top}px;`;
        };
        document.onmouseup = () => {
          const lastTime = new Date().getTime();
          if ((lastTime - firstTime) < 200) {
            el.setAttribute('data-flag', true);
          }
          document.onmousemove = null;
          document.onmouseup = null;
        };
      };

      // 在指令销毁时移除事件监听器
      cleanupMap.set(el, () => {
        window.removeEventListener('resize', handleResize);
      });
    });
  },
  unbind(el) {
    // 清理事件监听器
    const cleanup = cleanupMap.get(el);
    if (cleanup) {
      cleanup();
      cleanupMap.delete(el);
    }
  }
});
```


