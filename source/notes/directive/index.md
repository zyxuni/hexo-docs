---
title: 长按复制功能
permalink: notes/directive/long-press-copy/
description: 长按复制功能
date: 2026-12-24 00:00:00
collection:
  profile: notebook
  id: directive
tags:
  - 自定义指令
---

## 功能描述
> 这是一个Vue自定义指令，用于实现长按复制功能。支持自定义长按时间、复制内容、按钮文本和成功提示文本。


## 使用方式

### 1. 基础用法

```vue
<template>
  <div v-long-press-copy="'要复制的文本'">
    长按复制：要复制的文本
  </div>
</template>
```

### 2. 传参用法

```vue
<template>
  <div v-long-press-copy="{ 
    text: '要复制的文本', 
    duration: 800,
    btnText: '复制',
    successText: '复制成功'
  }">
    长按复制：要复制的文本
  </div>
</template>
```

### 3. 函数用法（动态获取文本）

```vue
<template>
  <div v-long-press-copy="{ 
    getText: () => '动态获取的文本',
    duration: 1000,
    btnText: '复制文本',
    successText: '文本复制成功'
  }">
    长按复制：动态获取的文本
  </div>
</template>
```

## 参数说明

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| text | String | '' | 要复制的文本内容 |
| duration | Number | 800 | 长按触发时间（毫秒），范围100-5000ms |
| getText | Function | - | 函数，动态获取要复制的文本内容 |
| btnText | String | '复制' | 复制按钮文本 |
| successText | String | '复制成功' | 复制成功提示文本 |

## 代码
```js
/*
  长按复制自定义指令 (v-long-press-copy)
  功能：实现长按复制功能，支持自定义长按时间和复制内容
  使用方式：
  1. 基础用法：v-long-press-copy="'要复制的文本'"
  2. 传参用法：v-long-press-copy="{ text: '要复制的文本', duration: 800 }"
  3. 函数用法：v-long-press-copy="{ getText: () => '动态获取的文本', duration: 1000 }"

  参数说明：
  - text: 要复制的文本内容
  - duration: 长按触发时间（毫秒），默认800ms
  - getText: 函数，动态获取要复制的文本内容
  - btnText: 复制按钮文本，默认"复制"
  - successText: 复制成功提示文本，默认"复制成功"
  安全特性：
  - 自动清理事件监听器和定时器，防止内存泄漏
  - 支持多个指令实例同时使用
  - 防止XSS攻击，对HTML内容进行转义
  - 错误处理和降级方案
*/
/* eslint-disable */
import Vue from 'vue';

Vue.directive('longPressCopy', {
  /**
   * 指令绑定时的钩子函数
   * @param {HTMLElement} el - 指令绑定的元素
   * @param {Object} binding - 指令对象，包含value、modifiers等
   */
  bind(el, binding) {
    // 私有变量，避免全局污染
    let copyTimer = null;
    let copyBtnVisible = false;
    let copyBtnPosition = { x: 0, y: 0 };
    let copyText = '';
    let copySuccessVisible = false;
    let copyBtn = null;
    let successTip = null;
    let successTimer = null; // 成功提示的定时器
    let isDestroyed = false; // 标记是否已销毁

    /**
     * 解析指令参数，支持多种传参方式
     * @returns {Object} 配置对象
     */
    const parseBinding = () => {
      let result = {
        text: '',
        duration: 800,
        btnText: '复制',
        successText: '复制成功',
      };
      try {
        if (typeof binding.value === 'string') {
          result.text = binding.value;
        }
        if (typeof binding.value === 'object' && binding.value !== null) {
          Object.assign(result, {
            text: binding.value.text || '',
            duration: Math.max(100, Math.min(5000, binding.value.duration || 800)), // 限制时间范围100-5000ms
            btnText: binding.value.btnText || '复制',
            successText: binding.value.successText || '复制成功',
            getText: binding.value.getText,
          });
        }
        return result;
      } catch (error) {
        console.error('长按复制指令：参数解析失败', error);
        return result;
      }
    };

    /**
     * 获取要复制的文本内容
     * @param {Object} config - 配置对象
     * @returns {string} 要复制的文本
     */
    const getCopyText = config => {
      let resultStr = config.text ? String(config.text) : '';
      try {
        if (config.getText && typeof config.getText === 'function') {
          resultStr = config.getText();
        }
        return resultStr;
      } catch (error) {
        console.error('长按复制指令：获取复制文本失败', error);
        return resultStr;
      }
    };

    /**
     * HTML转义，防止XSS攻击
     * @param {string} text - 要转义的文本
     * @returns {string} 转义后的文本
     */
    const escapeHtml = text => {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    };

    /**
     * 安全地移除DOM元素
     * @param {HTMLElement} element - 要移除的元素
     */
    const safeRemoveElement = element => {
      if (element && element.parentNode && document.body.contains(element)) {
        try {
          element.parentNode.removeChild(element);
        } catch (error) {
          console.warn('长按复制指令：移除元素失败', error);
        }
      }
    };

    /**
     * 创建复制按钮
     * @param {Object} config - 配置对象
     */
    const createCopyBtn = config => {
      try {
        // 先移除已存在的按钮
        if (copyBtn) {
          safeRemoveElement(copyBtn);
        }

        copyBtn = document.createElement('div');
        copyBtn.className = 'copy-btn-pop';
        copyBtn.textContent = escapeHtml(config.btnText);
        copyBtn.style.cssText = `
          position: fixed;
          left: ${Math.max(0, copyBtnPosition.x)}px;
          top: ${Math.max(0, copyBtnPosition.y)}px;
          z-index: 9999;
          background: #222;
          color: #fff;
          padding: 10px 24px;
          border-radius: 8px;
          font-size: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          user-select: none;
          cursor: pointer;
          max-width: 200px;
          word-wrap: break-word;
        `;

        // 绑定点击事件
        const handleBtnClick = e => {
          e.stopPropagation();
          copyToClipboard();
        };

        copyBtn.addEventListener('click', handleBtnClick);
        document.body.appendChild(copyBtn);
      } catch (error) {
        console.error('长按复制指令：创建复制按钮失败', error);
      }
    };

    /**
     * 创建成功提示
     * @param {Object} config - 配置对象
     */
    const createSuccessTip = config => {
      try {
        // 先移除已存在的提示
        if (successTip) {
          safeRemoveElement(successTip);
        }

        successTip = document.createElement('div');
        successTip.className = 'copy-success-pop';
        successTip.innerHTML = `<span style="margin-right: 8px;">✔</span>${escapeHtml(config.successText)}`;
        successTip.style.cssText = `
          position: fixed;
          left: 50%;
          top: 60%;
          transform: translate(-50%, -50%);
          z-index: 9999;
          background: #333;
          color: #fff;
          padding: 10px 20px;
          border-radius: 8px;
          max-width: 300px;
          word-wrap: break-word;
          text-align: center;
        `;

        document.body.appendChild(successTip);
      } catch (error) {
        console.error('长按复制指令：创建成功提示失败', error);
      }
    };

    /**
     * 复制到剪贴板
     */
    const copyToClipboard = () => {
      try {
        const config = parseBinding();
        const textToCopy = getCopyText(config);

        if (!textToCopy) {
          console.warn('长按复制指令：没有要复制的文本内容');
          return;
        }

        // 优先使用现代Clipboard API
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(textToCopy)
            .then(() => {
              showSuccessTip(config);
            })
            .catch(error => {
              console.warn('长按复制指令：Clipboard API失败，使用降级方案', error);
              fallbackCopyTextToClipboard(textToCopy, config);
            });
        } else {
          fallbackCopyTextToClipboard(textToCopy, config);
        }
      } catch (error) {
        console.error('长按复制指令：复制失败', error);
      }
    };

    /**
     * 降级复制方案（兼容旧浏览器）
     * @param {string} text - 要复制的文本
     * @param {Object} config - 配置对象
     */
    const fallbackCopyTextToClipboard = (text, config) => {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        textarea.style.top = '-9999px';
        textarea.style.opacity = '0';
        textarea.setAttribute('readonly', '');

        document.body.appendChild(textarea);
        textarea.select();
        textarea.setSelectionRange(0, 99999); // 兼容移动端

        const successful = document.execCommand('copy');
        safeRemoveElement(textarea);

        if (successful) {
          showSuccessTip(config);
        } else {
          console.error('长按复制指令：execCommand复制失败');
        }
      } catch (error) {
        console.error('长按复制指令：降级复制方案失败', error);
      }
    };

    /**
     * 显示成功提示
     * @param {Object} config - 配置对象
     */
    const showSuccessTip = config => {
      try {
        hideCopyBtn();
        createSuccessTip(config);
        copySuccessVisible = true;

        // 清除之前的定时器
        if (successTimer) {
          clearTimeout(successTimer);
        }

        // 设置自动隐藏定时器
        successTimer = setTimeout(() => {
          if (!isDestroyed && successTip && document.body.contains(successTip)) {
            safeRemoveElement(successTip);
            successTip = null;
          }
          copySuccessVisible = false;
          successTimer = null;
        }, 1200);
      } catch (error) {
        console.error('长按复制指令：显示成功提示失败', error);
      }
    };

    /**
     * 隐藏复制按钮
     */
    const hideCopyBtn = () => {
      try {
        copyBtnVisible = false;
        if (copyBtn && document.body.contains(copyBtn)) {
          safeRemoveElement(copyBtn);
          copyBtn = null;
        }
      } catch (error) {
        console.error('长按复制指令：隐藏复制按钮失败', error);
      }
    };

    /**
     * 点击外部关闭弹窗
     * @param {Event} e - 事件对象
     */
    const handleClickOutside = e => {
      try {
        if (copyBtnVisible && copyBtn && !copyBtn.contains(e.target)) {
          hideCopyBtn();
          removeGlobalListeners();
        }
      } catch (error) {
        console.error('长按复制指令：处理外部点击失败', error);
      }
    };

    /**
     * 移除全局事件监听器
     */
    const removeGlobalListeners = () => {
      try {
        document.removeEventListener('mousedown', handleClickOutside, true);
        document.removeEventListener('touchstart', handleClickOutside, true);
      } catch (error) {
        console.error('长按复制指令：移除全局监听器失败', error);
      }
    };

    /**
     * 长按开始处理
     * @param {TouchEvent} e - 触摸事件对象
     */
    const handleTouchStart = e => {
      try {
        if (isDestroyed) return;

        const config = parseBinding();
        const textToCopy = getCopyText(config);

        if (!textToCopy) {
          return;
        }

        // 清除之前的定时器
        if (copyTimer) {
          clearTimeout(copyTimer);
        }

        copyTimer = setTimeout(() => {
          if (isDestroyed) return;

          copyText = textToCopy;
          const touch = e.touches[0];

          // 计算按钮位置，确保不超出屏幕边界
          const maxX = window.innerWidth - 100;
          const maxY = window.innerHeight - 60;
          copyBtnPosition = {
            x: Math.min(Math.max(0, touch.clientX - 20), maxX),
            y: Math.min(Math.max(0, touch.clientY - 60), maxY),
          };

          copyBtnVisible = true;
          createCopyBtn(config);

          // 添加全局点击监听
          document.addEventListener('mousedown', handleClickOutside, true);
          document.addEventListener('touchstart', handleClickOutside, true);
        }, config.duration);
      } catch (error) {
        console.error('长按复制指令：长按开始处理失败', error);
      }
    };

    /**
     * 长按结束处理
     */
    const handleTouchEnd = () => {
      try {
        if (copyTimer) {
          clearTimeout(copyTimer);
          copyTimer = null;
        }
      } catch (error) {
        console.error('长按复制指令：长按结束处理失败', error);
      }
    };

    /**
     * 长按移动处理（取消长按）
     */
    const handleTouchMove = () => {
      try {
        handleTouchEnd();
      } catch (error) {
        console.error('长按复制指令：长按移动处理失败', error);
      }
    };

    /**
     * 阻止右键菜单
     * @param {Event} e - 事件对象
     */
    const handleContextMenu = e => {
      try {
        e.preventDefault();
      } catch (error) {
        console.error('长按复制指令：阻止右键菜单失败', error);
      }
    };

    // 绑定事件监听器
    el.addEventListener('touchstart', handleTouchStart, { passive: false });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: true });
    el.addEventListener('contextmenu', handleContextMenu, { passive: false });

    /**
     * 清理函数，用于销毁时清理所有资源
     */
    const cleanup = () => {
      try {
        isDestroyed = true;

        // 清除定时器
        if (copyTimer) {
          clearTimeout(copyTimer);
          copyTimer = null;
        }

        if (successTimer) {
          clearTimeout(successTimer);
          successTimer = null;
        }

        // 移除DOM元素
        hideCopyBtn();
        if (successTip && document.body.contains(successTip)) {
          safeRemoveElement(successTip);
          successTip = null;
        }

        // 移除全局事件监听器
        removeGlobalListeners();

        // 移除元素事件监听器
        el.removeEventListener('touchstart', handleTouchStart);
        el.removeEventListener('touchend', handleTouchEnd);
        el.removeEventListener('touchmove', handleTouchMove);
        el.removeEventListener('contextmenu', handleContextMenu);
      } catch (error) {
        console.error('长按复制指令：清理失败', error);
      }
    };

    // 将清理函数保存到元素上，供unbind钩子使用
    el._longPressCopyCleanup = cleanup;
  },

  /**
   * 指令解绑时的钩子函数
   * @param {HTMLElement} el - 指令绑定的元素
   */
  unbind(el) {
    try {
      // 调用清理函数
      if (el._longPressCopyCleanup && typeof el._longPressCopyCleanup === 'function') {
        el._longPressCopyCleanup();
        delete el._longPressCopyCleanup;
      }
    } catch (error) {
      console.error('长按复制指令：解绑失败', error);
    }
  },

  /**
   * 指令更新时的钩子函数（可选）
   * @param {HTMLElement} el - 指令绑定的元素
   * @param {Object} binding - 指令对象
   */
  update(el, binding) {
    // 如果指令值发生变化，可以在这里处理
    // 目前不需要特殊处理，因为每次长按都会重新解析参数
  },
});
/* eslint-enable */

```
