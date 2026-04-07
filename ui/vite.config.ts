import { rmSync } from "fs";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

const cleanPlugin = (outDir: string) => ({
  name: "clean-dist",
  buildStart() {
    rmSync(outDir, { recursive: true, force: true });
  },
});

interface RewriteComfyImportsOptions {
  isDev: boolean;
}

const rewriteComfyImports = ({ isDev }: RewriteComfyImportsOptions) => {
  return {
    name: "rewrite-comfy-imports",
    resolveId(source: string) {
      if (!isDev) {
        return;
      }
      if (source === "/scripts/app.js") {
        return "http://127.0.0.1:8188/scripts/app.js";
      }
      if (source === "/scripts/api.js") {
        return "http://127.0.0.1:8188/scripts/api.js";
      }
      return null;
    },
  };
};

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    cssInjectedByJsPlugin(),
    rewriteComfyImports({ isDev: mode === "development" }),
    cleanPlugin(path.resolve(__dirname, "../dist")),
  ],
  build: {
    emptyOutDir: true,
    rollupOptions: {
      external: ["/scripts/app.js", "/scripts/api.js"],
      input: {
        main: path.resolve(__dirname, "src/main.tsx"),
      },
      output: {
        dir: "../dist",
        entryFileNames:
          "comfyui_frontend_react_extension_template_ext/[name].js",
        chunkFileNames:
          "comfyui_frontend_react_extension_template_ext/[name].js",
        assetFileNames:
          "comfyui_frontend_react_extension_template_ext/[name][extname]",
      },
    },
  },
}));
