# Webstudio for Dopame

An acde app made with `acdev new` on the Vue template: acde runs it as a desktop app, and the `acde:` modules
(files, windows, the system) exist only there.

| Run | What you get |
| --- | --- |
| `bun run acde:dev` | The app in acdev runtime, rebuilt and reloaded on every save |
| `bun run acde:build` | The acde package, in `.acde/` |
| `bun run acde:check` | Checks `acde.config.jsonc`: the app's id, name, icon and capabilities |
| `acdev test` | The `*.e2e.ts` tests, end to end, each in its own session |
| `acdev install` | Builds it and adds it to the acde desktop of this machine |

`bun run dev` and `bun run build` are Vue's own: a page in your browser and plain web files. `acde.vite.ts` (in the Vite config) lets them load pages that import `acde:`; the calls fail there.

While it runs, `acdev shot`, `acdev console`, `acdev eval` and `acdev inspect` look into it; `acdev help` lists every command.
The full guide is the acdev skill: `acdev skills path` prints where it is.

## About the Vue template

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).
