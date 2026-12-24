// Regenerate client.js (the module-loader artifact) from theme.css.
// Run with: node build.mjs   (inside this directory)
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const dir = dirname(fileURLToPath(import.meta.url))
const css = readFileSync(join(dir, 'theme.css'), 'utf8')

const source = `/* Generated from theme.css by build.mjs — do not edit by hand. */
window.__ModuleLoader__.load({
  id: 'dsh-macos27-theme',
  factory(require) {
    var STYLE_ID = 'dsh-macos27-theme'
    var CSS = ${JSON.stringify(css)}

    function apply(ctx) {
      ctx.effect(function () {
        if (typeof document === 'undefined') return
        var style = document.createElement('style')
        style.id = STYLE_ID
        style.setAttribute('data-dsh-theme', 'macos27')
        style.textContent = CSS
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

    return { apply: apply }
  },
})
`

writeFileSync(join(dir, 'client.js'), source)
console.log('wrote client.js (' + source.length + ' bytes, css ' + css.length + ' bytes)')
