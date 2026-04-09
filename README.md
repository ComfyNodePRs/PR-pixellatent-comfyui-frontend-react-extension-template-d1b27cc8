# ComfyUI Frontend React Extension Template

A modern template for creating ComfyUI extensions using React, TypeScript, and Vite. Provides a solid foundation for building UI components, panels, and tabs within ComfyUI.

## Features

- ⚛️ **React 19** with TypeScript
- 🚀 **Vite** for fast development and efficient builds
- 🎨 **CSS-in-JS** via vite-plugin-css-injected-by-js
- 🔧 **Hot Module Replacement (HMR)** for instant development feedback
- 📦 **Code Splitting** with React.lazy() support
- 🎯 **Type Safety** with strict TypeScript configuration
- 🧩 **ComfyUI Integration** via Typed Stubs
- 📱 **Bottom Panel Tabs** API support
- 🎛️ **Sidebar Tabs** API support
- 📋 **Top Bar Menu** API support
- 🎨 **Theme-aware** styling with ComfyUI CSS variables
- 🔘 **Custom Nodes** with widgets (ButtonNode example included)
- 💬 **Dual-mode Dialogs** (Counter + Message modes)

## Prerequisites

- Node.js 18+ and npm
- ComfyUI installed and running
- Basic knowledge of React and TypeScript

## Installation

1. Clone this template into your ComfyUI `custom_nodes` directory:
```bash
cd ComfyUI/custom_nodes
git clone <repository-url> pixellatent-comfyui-frontend-react-extension-template
```

2. Install dependencies:
```bash
cd pixellatent-comfyui-frontend-react-extension-template/ui
npm install
```

3. Build the extension:
```bash
npm run build
```

4. Start ComfyUI and the extension will load automatically

## Development

### Start Development Server

```bash
cd ui
npm run dev
```

The dev server runs at `http://localhost:5173`. Open ComfyUI at `http://127.0.0.1:8188` to see real-time changes.

### Watch Mode

For continuous builds during development:
```bash
npm run watch
```

### Production Build

```bash
npm run build
```

This compiles TypeScript and bundles with Vite. Output goes to `dist/comfyui_frontend_react_extension_template_ext/`.

### Lint Code

```bash
npm run lint
```

### Preview Production Build

```bash
npm run preview
```

## How It Works

### Python Backend (`__init__.py`)

Serves the built JavaScript files via aiohttp and registers the web directory with ComfyUI's extension system. Also checks if the `dist/` folder exists and warns if you haven't built yet.

### React Frontend

The extension registers with ComfyUI using the `comfy.registerExtension()` API:

1. **Setup Phase**: Initialize, show toasts, or prepare resources
2. **Panel Registration**: Add tabs to bottom panel, sidebar, or top bar menu
3. **Component Rendering**: Mount React components into ComfyUI's DOM

### TypeScript Stubs

The `src/stubs/` directory contains type definitions for ComfyUI's internal APIs (`app` and `api`). TypeScript path mapping allows you to import them like:

```typescript
import { app as comfy } from "/scripts/app.js";
import { api } from "/scripts/api.js";
```

During development, Vite rewrites these imports to `http://127.0.0.1:8188/` to load the actual ComfyUI APIs. In production, they're marked as external and used directly from ComfyUI.

## Creating New Components

### UI Components

1. Create a new component in `ui/src/components/`:
```typescript
// ui/src/components/MyComponent.tsx
export default function MyComponent() {
  return <div>Hello from MyComponent!</div>;
}
```

2. Import and use it with lazy loading in `main.tsx`:
```typescript
const MyComponent = await React.lazy(() => import("./components/MyComponent"));
```

3. Add to a panel (bottom panel, sidebar, or top bar menu):
```typescript
// Bottom Panel
bottomPanelTabs: [{
  id: "my-component-tab",
  title: "My Component",
  type: "custom",
  render: (el) => {
    const container = document.createElement("div");
    container.id = "my-component-tab";
    el.appendChild(container);
    ReactDOM.createRoot(container).render(
      <React.StrictMode><MyComponent /></React.StrictMode>
    );
  },
}],

// Sidebar
comfy.extensionManager.registerSidebarTab({
  id: "my-sidebar",
  icon: "pi pi-star",
  title: "My Sidebar",
  type: "custom",
  render: (el) => { /* same as above */ },
}),

// Top Bar Menu
commands: [{
  id: "my-command",
  label: "My Command",
  icon: "pi pi-play",
  function: () => { /* command logic */ },
}],
menuCommands: [{
  path: ["My Menu", "My Section"],
  commands: ["my-command"],
}],
```

### Custom Nodes with Widgets

This template includes a ButtonNode example that demonstrates how to create nodes with custom widgets.

#### Step 1: Define the Python Node (`__init__.py`)

```python
class ButtonNode:
    def __init__(self):
        pass

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {},
            "optional": {},
            "hidden": {},
        }

    RETURN_TYPES = ()
    RETURN_NAMES = ()
    FUNCTION = "process"
    CATEGORY = "ui"
    OUTPUT_NODE = True

    def process(self):
        return {}

NODE_CLASS_MAPPINGS["ButtonNode"] = ButtonNode
```

#### Step 2: Add Frontend Widget (`main.tsx`)

```typescript
comfy.registerExtension({
  name: "template.ComfyUIFrontendReactExtension",

  async beforeRegisterNodeDef(nodeType: any) {
    if (nodeType.comfyClass === "ButtonNode") {
      const onNodeCreated = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function (...args: unknown[]) {
        const r = onNodeCreated?.apply(this, args);

        this.addWidget(
          "button",
          "Open Modal",
          "Open",
          () => {
            import("./utils/counter-dialog.ts").then((module) => {
              module.openCounterDialog();
            });
          }
        );

        return r;
      };
    }
  },
});
```

#### Step 3: Build and Use

1. Build the extension: `npm run build`
2. Restart ComfyUI
3. Search for "ButtonNode" in the node picker
4. Add the node to your workflow - it will have a button widget that opens the counter dialog

#### Available Widget Types

- `button` - Button with label and callback
- `combo` - Dropdown selection
- `number` / `int` - Number input
- `toggle` - Boolean toggle
- `string` - Text input
- `color` - Color picker
- And many more - see ComfyUI documentation
```

## Styling Guidelines

Use ComfyUI CSS variables for theme-aware styling:

- **Backgrounds**: `--base-background`, `--secondary-background`, `--dialog-surface`
- **Text**: `--text-primary`, `--text-secondary`, `--fg-color`
- **Borders**: `--border-color`, `--p-border-color`
- **Buttons**: `--primary-background`, `--button-surface`, `--button-hover-surface`
- **Accents**: `--color-accent-blue`, `--color-accent-primary`
- **Shadows**: `--interface-panel-box-shadow`, `--backdrop`

Always provide fallback values: `var(--variable-name, #fallback-color)`

Ensure good color contrast (WCAG AA) for accessibility:
- Text on light backgrounds: Use dark colors (#111827, #374151)
- Text on dark backgrounds: Use light colors (#ffffff, #f9fafb)
- Interactive elements: Add hover states for visual feedback
```

## Enhanced Components

### CounterDialog

The CounterDialog component supports two modes:

**Counter Mode (default)**: Interactive counter with increment/decrease buttons
```typescript
import { openCounterDialog } from "./utils/counter-dialog";

// Open default counter dialog
openCounterDialog();
```

## Available Scripts

| Command           | Description                                         |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Run Vite dev server with HMR                        |
| `npm run build`   | Compile TypeScript + build with Vite for production |
| `npm run watch`   | Build in watch mode for continuous development      |
| `npm run lint`    | Check code quality with ESLint                      |
| `npm run preview` | Preview production build                            |

## Adding Dependencies

```bash
npm install <package-name>
```

For TypeScript types:
```bash
npm install -D @types/<package-name>
```

## Troubleshooting

### Extension Not Loading

1. Ensure you ran `npm run build` in the `ui/` directory
2. Check the ComfyUI console for error messages
3. Verify the `dist/` folder exists and contains `main.js`

### Dev Server Not Connecting

- Ensure ComfyUI is running at `http://127.0.0.1:8188`
- Check that no firewall is blocking the connection
- Verify the port in `vite.config.ts` matches your ComfyUI setup

### TypeScript Errors

- Run `npm run lint` to see all issues
- Check strict mode settings in `tsconfig.app.json`
- Ensure all dependencies are installed with `npm install`

## Resources

- [ComfyUI GitHub](https://github.com/comfyanonymous/ComfyUI)
- [ComfyUI React Extension Template](https://github.com/Comfy-Org/ComfyUI-React-Extension-Template)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [AGENTS.md](./AGENTS.md) - Detailed coding guidelines for agents

## License

This template is provided as-is for creating ComfyUI extensions according to your needs.
