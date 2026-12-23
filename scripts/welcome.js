'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { getHeroEffectDefinition } = require('hexo-theme-stellar/scripts/lib/hero-effect-registry');

// Independent welcome layout; use the theme's built-in effect definition, never
// duplicate its shader or defaults. The ordinary content pages keep their theme layout.
hexo.extend.generator.register('welcome', function(locals) {
  const hero = locals.data.welcome?.hero || {};
  const effect = hero.background?.effect || {};
  const definition = getHeroEffectDefinition(effect.type || 'galaxy');
  if (!definition) throw new Error(`Unknown welcome effect: ${effect.type}`);
  const settings = {
    enabled: hero.enabled === true,
    background: definition.presentation(effect.options || {}).background,
    resource: { module: definition.module, defaults: definition.defaults },
    options: effect.options || {}
  };
  const template = fs.readFileSync(path.join(hexo.source_dir, '_welcome/index.html'), 'utf8');
  return {
    path: 'index.html',
    data: template.replace('__WELCOME_EFFECT_CONFIG__', JSON.stringify(settings).replace(/</g, '\\u003c'))
  };
});
