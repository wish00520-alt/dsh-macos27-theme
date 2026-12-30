// Regenerate client.js (the module-loader artifact) from theme.css and the
// bundled My Plugins workbench (src/workbench.template.js + workbench.css).
// Run with: node build.mjs   (inside this directory)
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const dir = dirname(fileURLToPath(import.meta.url))
const themeCss = readFileSync(join(dir, 'theme.css'), 'utf8')
const workbenchCss = readFileSync(join(dir, 'src/workbench.css'), 'utf8')
const workbenchTemplate = readFileSync(join(dir, 'src/workbench.template.js'), 'utf8')
const zhCopy = JSON.parse(readFileSync(join(dir, 'src/zh-copy.json'), 'utf8'))

const zhMarker = '/*__ZH_COPY__*/'
const cssMarker = '/*__CSS__*/'
if (!workbenchTemplate.includes(zhMarker)) throw new Error('Missing marker ' + zhMarker)
if (!workbenchTemplate.includes(cssMarker)) throw new Error('Missing marker ' + cssMarker)
for (const [name, copy] of Object.entries(zhCopy)) {
  if (!copy || typeof copy.chineseName !== 'string' || !copy.chineseName.trim()) {
    throw new Error('Missing Chinese name for ' + name)
  }
  if (typeof copy.introZh !== 'string' || !copy.introZh.trim()) {
    throw new Error('Missing Chinese description for ' + name)
  }
  if ([...copy.introZh].length > 20) {
    throw new Error('Chinese description for ' + name + ' is over 20 characters')
  }
}

const workbenchSource = workbenchTemplate
  .replace(cssMarker, () => JSON.stringify(workbenchCss))
  .replace(zhMarker, () => JSON.stringify(zhCopy))

const source = `/* Generated from theme.css, src/workbench.template.js and src/workbench.css by build.mjs — do not edit by hand. */
window.__ModuleLoader__.load({
  id: 'dsh-macos27-theme',
  factory(require) {
    var STYLE_ID = 'dsh-macos27-theme'
    var THEME_CSS = ${JSON.stringify(themeCss)}

    function applyTheme(ctx) {
      ctx.effect(function () {
        if (typeof document === 'undefined') return
        var style = document.createElement('style')
        style.id = STYLE_ID
        style.setAttribute('data-dsh-theme', 'macos27')
        style.textContent = THEME_CSS
        // Page chunks for lazily-loaded views (Plugins, Scheduler, Settings…) are
        // appended after boot. Keeping our stylesheet as the last node of <html>
        // makes sure it wins the cascade for those chunks too.
        document.documentElement.appendChild(style)
        var pinLast = function () {
          if (document.documentElement.lastElementChild !== style) {
            document.documentElement.appendChild(style)
          }
        }
        var observer = null
        if (typeof MutationObserver === 'function') {
          observer = new MutationObserver(pinLast)
          observer.observe(document.documentElement, { childList: true })
        }
        return function () {
          if (observer) observer.disconnect()
          if (style.parentNode) style.parentNode.removeChild(style)
        }
      })
    }

${workbenchSource}
    var workbench = MyPluginsWorkbench(require)

    function apply(ctx) {
      applyTheme(ctx)
      workbench.apply(ctx)
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.pluginManager'],
      apply: apply,
    }
  },
})
`

writeFileSync(join(dir, 'client.js'), source)
console.log('wrote client.js (' + source.length + ' bytes, theme css ' + themeCss.length + ' bytes, workbench css ' + workbenchCss.length + ' bytes)')
