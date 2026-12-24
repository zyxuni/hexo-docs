'use strict';
const yaml = require('js-yaml');
const { escapeHTML } = require('hexo-util');

// A block tag for personal shortcut notes: a YAML list of title/keys pairs.
hexo.extend.tag.register('shortcut_cards', function(args, content) {
  const items = yaml.load(content);
  if (!Array.isArray(items)) throw new Error('shortcut_cards: 请填写 title 和 keys 组成的 YAML 列表');
  const cards = items.map((item, index) => {
    if (!item || typeof item.title !== 'string' || typeof item.keys !== 'string') {
      throw new Error(`shortcut_cards: 第 ${index + 1} 项需要 title 和 keys 字符串`);
    }
    const keys = item.keys.split(/\s*\+\s*/).map(key => `<kbd>${escapeHTML(key)}</kbd>`).join('<span class="shortcut-card__plus" aria-hidden="true">+</span>');
    return `<li class="shortcut-card"><span class="shortcut-card__number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><h3 class="shortcut-card__title">${escapeHTML(item.title)}</h3><div class="shortcut-card__keys" aria-label="${escapeHTML(item.keys)}">${keys}</div></li>`;
  }).join('');
  return `<ul class="shortcut-cards" aria-label="快捷键卡片">${cards}</ul>`;
}, { ends: true });

// Only pages using this tag load the card stylesheet.
hexo.extend.filter.register('after_render:html', function(html) {
  if (!html.includes('class="shortcut-cards"')) return html;
  const root = '/' + String(hexo.config.root || '/').replace(/^\/+|\/+$/g, '');
  const href = (root === '/' ? '' : root) + '/css/shortcut-cards.css';
  return html.replace('</head>', `<link rel="stylesheet" data-stellar-page-style href="${escapeHTML(href)}"></head>`);
});
