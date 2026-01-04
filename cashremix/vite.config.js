import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// Updated imports for esbuild polyfills
import { NodeGlobalsPolyfillPlugin } from "@esbuild-plugins/node-globals-polyfill";
import { NodeModulesPolyfillPlugin } from "@esbuild-plugins/node-modules-polyfill";

export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: "globalThis",
      },
      // New format: plugins must be instantiated with `new`
      plugins: [
        new NodeGlobalsPolyfillPlugin({ buffer: true }),
        new NodeModulesPolyfillPlugin(),
      ],
    },
  },
  resolve: {
    alias: {
      util: "rollup-plugin-node-polyfills/polyfills/util",
      buffer: "rollup-plugin-node-polyfills/polyfills/buffer-es6",
    },
  },
});
