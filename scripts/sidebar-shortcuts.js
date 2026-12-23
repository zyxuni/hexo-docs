'use strict';
const { escapeHTML } = require('hexo-util');

const paths = {
  album: '<rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="8" cy="10" r="1.5"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
  talks: '<path d="M20 11a8 8 0 0 1-8 8H5l-3 3v-9a9 9 0 1 1 18-2Z"/><path d="M7 10h8M7 14h5"/>',
  memo: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v4H9zM9 12h6M9 16h4"/>',
  blog: '<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14z"/>',
  notes: '<path d="M12 6C9 3 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/>',
  wiki: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M5 7H2M5 12H2M5 17H2M10 8h6M10 12h6M10 16h4"/>'
};

// Add quick links inside the existing brand header, keeping Stellar's menus,
// search and widgets intact. No theme package files are modified.
hexo.extend.filter.register('after_render:html', function(html) {
  const items = hexo.locals.get('data').sidebar?.shortcuts || [];
  if (!items.length) return html;
  const root = '/' + String(hexo.config.root || '/').replace(/^\/+|\/+$/g, '');
  const prefix = root === '/' ? '' : root;
  const nav = '<nav class="sidebar-shortcuts" aria-label="快捷入口">' + items.map(item => {
    const title = escapeHTML(String(item.title));
    const href = escapeHTML(prefix + '/' + String(item.url).replace(/^\/+/, ''));
    return `<a class="sidebar-shortcut" href="${href}" title="${title}" aria-label="${title}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[item.icon] || paths.wiki}</svg><span class="shortcut-tooltip" aria-hidden="true">${title}</span></a>`;
  }).join('') + '</nav>';
  return html.replace(/<header class="brand-header[^\"]*">[\s\S]*?<\/header>/g, header => {
    if (header.includes('sidebar-shortcuts')) return header;
    return header.includes('<div class="brand-search">')
      ? header.replace('<div class="brand-search">', nav + '<div class="brand-search">')
      : header.replace('</header>', nav + '</header>');
  });
});
