/* Content-only palettes. The standalone welcome page never loads this script. */
(() => {
  'use strict';
  if (window.zyxuinReadingThemes) return;
  window.zyxuinReadingThemes = true;
  const themes = {cosmic:'星海流光', paper:'默认暖纸', mint:'薄荷花园', blue:'晴空浅蓝', lavender:'淡紫书笺'};
  const key = 'zyxuin.readingTheme';
  let selected = 'cosmic';
  try { selected = localStorage.getItem(key) || selected; } catch (_) {}
  function apply(value) {
    selected = Object.hasOwn(themes, value) ? value : 'cosmic';
    const mode = selected === 'cosmic' ? 'dark' : 'light';
    document.documentElement.dataset.readingTheme = selected;
    document.documentElement.dataset.theme = mode;
    // Keep Stellar's native component palette in sync on future page loads.
    try {
      localStorage.setItem(key, selected);
      localStorage.setItem('Stellar.colorScheme', mode);
    } catch (_) {}
    document.dispatchEvent(new CustomEvent('stellar:color-scheme-change', {detail:{mode, resolvedMode:mode}}));
    document.dispatchEvent(new CustomEvent('reading-theme-change'));
  }
  apply(selected);
  document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('welcome-page')) return;
    const label = document.createElement('label');
    label.className = 'reading-theme-switch';
    const caption = document.createElement('span');
    caption.textContent = '内容主题';
    const select = document.createElement('select');
    select.setAttribute('aria-label', '切换内容页主题');
    for (const [value, name] of Object.entries(themes)) {
      select.add(new Option(name, value));
    }
    select.value = selected;
    select.addEventListener('change', () => apply(select.value));
    label.append(caption, select);
    document.body.append(label);
  }, {once:true});
})();
