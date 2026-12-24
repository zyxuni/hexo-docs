'use strict';
const { getHeroEffectDefinition } = require('hexo-theme-stellar/scripts/lib/hero-effect-registry');
hexo.extend.filter.register('after_render:html', function(html) {
  const marker = '<!-- CONTENT_EFFECT -->';
  if (!html.includes(marker)) return html;
  const data = hexo.locals.get('data');
  const config = data['content-effect'] || {};
  if (config.enabled !== true) return html.replace(marker, '');
  const effect = config.inherit_home ? data.welcome?.hero?.background?.effect || {} : config.effect || {};
  const definition = getHeroEffectDefinition(effect.type || 'ferrofluid');
  if (!definition) throw new Error(`Unknown content effect: ${effect.type}`);
  const settings = JSON.stringify({
    enabled: true,
    background: definition.presentation(effect.options || {}).background,
    resource: {module: definition.module, defaults: definition.defaults},
    options: effect.options || {}
  }).replace(/</g, '\\u003c');
  return html.replace(marker, `<canvas id="welcome-effect" class="content-flow" aria-hidden="true"></canvas><script type="application/json" id="welcome-effect-config">${settings}</script>`);
});
