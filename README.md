# vite `resolve.tsconfigPaths` — fails from a Vue SFC virtual-module importer

Minimal reproduction for a vite **8.1.x** regression.

With `resolve.tsconfigPaths: true`, a tsconfig `paths` alias (`@/*` → `./src/*`)
fails to resolve **when the importer is a Vue SFC's virtual `<script>` module**
(`App.vue?vue&type=script&setup=true&lang.ts`). The same specifier resolves fine
from a plain `.ts` importer, or when using `resolve.alias`. There are **no
TypeScript project references** — a single root `tsconfig.json`.

## Reproduce

```sh
npm install
npm run build
```

### Actual (vite 8.1.2)

```
Error: [vite]: Rolldown failed to resolve import "@/message"
  from ".../src/App.vue?vue&type=script&setup=true&lang.ts".
```

### Expected

Build succeeds (as it does on vite 8.0.16), resolving `@/message` → `src/message.ts`.

## Isolation (all on vite 8.1.2, same `@/message` target)

| Importer of `@/message`                                   | Resolves? |
| --------------------------------------------------------- | --------- |
| `src/main.ts` (plain `.ts`)                               | ✅        |
| `src/App.vue` `<script setup>` (SFC virtual module)       | ❌        |
| relative `./message` from the same SFC                    | ✅        |
| `resolve.alias: { "@": … }` instead of `tsconfigPaths`    | ✅        |

Only tsconfig-`paths` resolution **from an SFC virtual-module importer** fails.

## Version / rolldown bisect

| vite   | rolldown | result     |
| ------ | -------- | ---------- |
| 8.0.16 | 1.0.3    | ✅ builds  |
| 8.1.2  | 1.1.4    | ❌ fails   |

Regression tracks the rolldown `1.0.x → 1.1.x` bump that introduced native
tsconfig-paths resolution (oxc-resolver).

## Workaround

Resolve the alias with `resolve.alias` instead of `resolve.tsconfigPaths`:

```ts
import { fileURLToPath } from "url";

resolve: {
  alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
}
```
