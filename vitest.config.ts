import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Node >= 25 enables its built-in Web Storage by default. Without
// --localstorage-file its `localStorage` global is undefined, and because it is
// already defined on globalThis the jsdom environment does not replace it, so
// tests touching localStorage crash. Turn Node's copy off (only where the flag
// exists) so jsdom's Storage is used on every Node version.
const nodeWebStorageOff = process.allowedNodeEnvironmentFlags.has("--no-experimental-webstorage")
  ? ["--no-experimental-webstorage"]
  : [];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Mirror the tsconfig "@/*" -> "./src/*" alias for imports under test.
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    execArgv: nodeWebStorageOff,
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    // Scaffold has no tests yet (added in Tasks 3.2+); don't red CI on empty runs.
    passWithNoTests: true,
    // Component tests live in tests/, colocated .test.tsx are also picked up.
    include: ["tests/**/*.{test,spec}.{ts,tsx}", "src/**/*.{test,spec}.{ts,tsx}"],
  },
});
