// acde: modules exist only when the app runs in acde (acdev dev, acdev build). This plugin lets the project's own
// Vite scripts work too: in `vite` every acde: import is a stand-in whose calls reject, in `vite build` it stays an
// import for the runtime to fill. Written by acdev new; acdev build adds the same plugin by itself.
import type { Plugin } from 'vite'

const PREFIX = "acde:"
const STUB = "\u0000acde-stub:"
const stub = (name: string): string => "const fail = (path) => Promise.reject(new Error(`${path}: only there when the app runs in acde`))\nconst make = (path) => new Proxy(function () {}, {\n  get: (_, key) => (key === 'then' || typeof key === 'symbol' ? undefined : key === 'on' ? () => () => false : make(`${path}.${key}`)),\n  apply: () => fail(path),\n})\nconst value = make(\"acde:__acde_name__\")\nexport { value as \"__acde_name__\" }\nexport default value\n"
  .replace("\"acde:__acde_name__\"", JSON.stringify(PREFIX + name))
  .replace("\"__acde_name__\"", JSON.stringify(name))

export default function acde(): Plugin {
  let serve = false
  return {
    name: 'acde',
    enforce: 'pre',
    configResolved(config) {
      serve = config.command === 'serve'
    },
    resolveId(id) {
      if (!id.startsWith(PREFIX)) return null
      return serve ? STUB + id.slice(PREFIX.length) : { id, external: true }
    },
    load(id) {
      return id.startsWith(STUB) ? stub(id.slice(STUB.length)) : null
    },
  }
}
