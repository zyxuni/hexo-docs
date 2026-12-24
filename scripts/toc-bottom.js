'use strict';

// Keep the theme's existing top/comments actions, adding a native bottom anchor.
hexo.extend.filter.register('after_render:html', function(html) {
  let added = false;
  html = html.replace(/<widget\b[^>]*\bid="data-toc"[^>]*>[\s\S]*?<\/widget>/g, widget => {
    if (widget.includes('class="toc-bottom-icon"')) return widget;
    const top = widget.match(/<a class="([^"]+)" onclick="util\.scrollTop\(\)"[\s\S]*?<\/a>/);
    if (!top) return widget;
    const bottom = `<a class="${top[1]}" href="#page-bottom" aria-label="直达底部"><span class="ui-icon toc-bottom-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7 8 5 5 5-5M7 13l5 5 5-5M5 21h14"/></svg></span><span>直达底部</span></a>`;
    added = true;
    return widget.replace(top[0], top[0] + bottom);
  });
  return added && !html.includes('id="page-bottom"')
    ? html.replace('</body>', '<div id="page-bottom" aria-hidden="true"></div></body>')
    : html;
});
