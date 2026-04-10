# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands run from `ui/`:

```bash
npm run dev      # Dev server with HMR at http://localhost:5173
npm run build    # TypeScript compile + Vite production build
npm run watch    # Continuous build in watch mode
npm run lint     # ESLint check on all .ts/.tsx files
npm run preview  # Preview production build locally
```

Build output goes to `dist/comfyui_frontend_react_extension_template_ext/`. The Python backend (`__init__.py`) serves this directory; ComfyUI must be restarted after a production build.

No test framework is configured — testing is done manually via ComfyUI.

## Architecture

This is a ComfyUI extension with two parts:

**Python backend (`__init__.py`)**: Registers the extension with ComfyUI, serves the built JS from `dist/`, and defines custom nodes (e.g., `ButtonNode`).

**TypeScript/React frontend (`ui/src/`)**: Registers with ComfyUI's extension API and mounts React components into ComfyUI's DOM.

### Key Files

- `ui/src/main.tsx` — Extension entry point. Calls `comfy.registerExtension()`, wires up all hooks (`beforeRegisterNodeDef`, `setup`, `bottomPanelTabs`, `commands`, `menuCommands`).
- `ui/src/stubs/app.ts`, `stubs/api.ts` — Type stubs for ComfyUI's `/scripts/app.js` and `/scripts/api.js`. TypeScript path aliases map the runtime paths to these stubs.
- `ui/src/utils/comfy.ts` — Re-exports `app` from the stub as `comfy`.
- `ui/src/utils/counter-dialog.ts` — Singleton dialog pattern: creates one React root, re-renders to open/close.
- `ui/vite.config.ts` — Custom `rewriteComfyImports` plugin rewrites `/scripts/*.js` imports to `http://127.0.0.1:8188/` in dev mode; marks them as external in production.

### Extension Registration

`main.tsx` is the single entry point for all ComfyUI integration:

```typescript
comfy.registerExtension({
  name: "template.ComfyUIFrontendReactExtension",
  async beforeRegisterNodeDef(nodeType) { /* hook node prototypes */ },
  async setup() { /* toast, sidebar tab registration */ },
  bottomPanelTabs: [{ id, title, type, render }],
  commands: [{ id, label, icon, function }],
  menuCommands: [{ path: [...], commands: [...] }],
});
```

Hook call order on page load: `init → beforeRegisterNodeDef (×N) → setup`. The `setup` hook fires last, after all nodes are registered.

### Component Mounting

ComfyUI passes a DOM element to the `render` callback; create a container inside it and mount React there:

```typescript
render: (el) => {
  const container = document.createElement("div");
  el.appendChild(container);
  ReactDOM.createRoot(container).render(
    <React.StrictMode><MyComponent /></React.StrictMode>
  );
}
```

### Singleton Dialog Pattern

Dialogs use a single persistent React root, re-rendered to open/close:

```typescript
let dialogRoot: ReactDOM.Root | null = null;

export function openDialog() {
  if (!dialogRoot) {
    const container = document.createElement("div");
    document.body.appendChild(container);
    dialogRoot = ReactDOM.createRoot(container);
  }
  const handleClose = () => {
    dialogRoot?.render(
      <React.StrictMode><Dialog visible={false} onClose={() => {}} /></React.StrictMode>
    );
  };
  dialogRoot.render(
    <React.StrictMode><Dialog visible={true} onClose={handleClose} /></React.StrictMode>
  );
}
```

### Vite Build Details

- CSS is embedded into JS via `vite-plugin-css-injected-by-js` — no separate CSS files in output.
- `/scripts/app.js` and `/scripts/api.js` are marked as external in production; ComfyUI provides them at runtime.
- In dev mode, those imports are rewritten to `http://127.0.0.1:8188/` so the dev server can resolve them.

### TypeScript Path Aliases

```
"/scripts/app.js" → "src/stubs/app"
"/scripts/api.js" → "src/stubs/api"
```

This lets you write `import { app } from "/scripts/app.js"` with full type safety during development.

## Adding Custom Nodes

1. Define the Python class in `__init__.py` and register it in `NODE_CLASS_MAPPINGS`.
2. In `main.tsx`, hook `beforeRegisterNodeDef` to check `nodeType.comfyClass === "MyNode"` and override `onNodeCreated` on the prototype.
3. Add widgets inside `onNodeCreated` via `this.addWidget(type, name, value, callback)`.
4. Always chain the original method: `const r = original?.apply(this, args); ... return r;`

## Styling

Use ComfyUI CSS variables with fallbacks for theme-aware styling:

```typescript
const styles: Record<string, React.CSSProperties> = {
  button: {
    backgroundColor: "var(--primary-background, var(--color-accent-blue, #3b82f6))",
    color: "var(--text-primary, #111827)",
  },
};
```

Key variables: `--base-background`, `--secondary-background`, `--text-primary`, `--text-secondary`, `--border-color`, `--primary-background`, `--color-accent-blue`.
