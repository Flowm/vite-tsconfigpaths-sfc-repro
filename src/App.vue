<script setup lang="ts">
// The importer of this module is the SFC virtual id
// "App.vue?vue&type=script&setup=true&lang.ts".
// `@/message` (tsconfig paths: "@/*" -> "./src/*") FAILS to resolve here under
// `resolve.tsconfigPaths: true` on vite 8.1.x. Imported from a plain .ts file,
// or resolved via `resolve.alias`, the exact same specifier works.
import { message } from "@/message";
</script>

<template>
  <p>{{ message }}</p>
</template>
