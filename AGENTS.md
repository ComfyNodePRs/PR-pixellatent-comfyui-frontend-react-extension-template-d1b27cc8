# AGENTS.md - Guide for Agentic Coding

## Build & Development Commands

- `npm run dev` - Start development server (Vite)
- `npm run build` - Production build (TypeScript compile + Vite bundle)
- `npm run watch` - Build in watch mode for development
- `npm run lint` - Run ESLint on codebase
- `npm run preview` - Preview production build locally

**Work Directory**: Frontend in `ui/`, build output in `dist/comfyui_frontend_react_extension_template_ext/`, Python backend in `__init__.py`

**Testing**: No test framework configured. Manual testing via ComfyUI. Add Vitest/Jest for unit tests.

## Code Style Guidelines

### TypeScript & Configuration
- **Strict TypeScript enabled**: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `erasableSyntaxOnly`
- **Target**: ES2023 with DOM libraries
- **Module System**: ES modules with bundler resolution
- **JSX**: `react-jsx` transform (no need to import React for JSX)
- **Path Aliases**: `/scripts/app.js` → `src/stubs/app`, `/scripts/api.js` → `src/stubs/api`

### React Conventions
- **Component Format**: Use functional components with hooks
- **Imports**: Import React explicitly when needed (e.g., `import React from "react"`)
- **Code Splitting**: Use `React.lazy()` for lazy loading components
- **State Management**: Use `useState` for local component state
- **Rendering**: Mount with `ReactDOM.createRoot()` and wrap in `<React.StrictMode>`
- **Event Handlers**: Use arrow functions in JSX (e.g., `onClick={() => setCount(count + 1)}`)

### File Structure
- **Components**: Place in `ui/src/components/` (create if needed)
- **Utils**: Place in `ui/src/utils/`
- **Stubs**: External ComfyUI APIs stubbed in `ui/src/stubs/`
- **Styles**: CSS files alongside components (e.g., `App.css` with `App.tsx`)

### Import Order
1. React imports 2. Third-party dependencies 3. Local imports 4. Type imports use `import type` 5. ComfyUI imports via stubs

### Naming Conventions
- **Components**: PascalCase (e.g., `App`, `MyComponent`)
- **Files**: PascalCase for components (e.g., `App.tsx`), camelCase for utilities (e.g., `comfy.ts`)
- **Variables/Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE or camelCase (consistent with codebase)
- **CSS Classes**: kebab-case (e.g., `.success-button`)

### Formatting & Style
- **Quotes**: Double quotes, **Semicolons**: Consistent, **Indentation**: 2 spaces
- **Line Length**: No strict limit, **Arrow Functions**: Prefer for callbacks, **Destructuring**: Use for props/objects

### Styling
- **Approach**: CSS modules or separate CSS files
- **Inline Styles**: Use for simple, dynamic styles (e.g., `style={{ padding: "10px" }}`)
- **CSS Classes**: Use for complex styling, define in .css files with kebab-case names

### Error Handling
- **Type Safety**: Leverage TypeScript types from `@comfyorg/comfyui-frontend-types`
- **Validation**: Check types at compile time, not runtime
- **Try-Catch**: Use for external API calls and I/O operations
- **Error Logging**: Python backend uses print statements with descriptive messages

### ComfyUI Extension API
- **Registration**: Use `comfy.registerExtension({ name, setup, ... })`
- **Setup**: Define `async setup()` for initialization (e.g., toasts)
- **Panels/Tabs**: Use `bottomPanelTabs` array with `id`, `title`, `type`, `render`
- **Mounting**: Create container element, append to provided element, then mount React
- **API Access**: Access ComfyUI via `/scripts/app.js` and `/scripts/api.js` stubs

### Vite Configuration
- **Plugins**: `react()`, `cssInjectedByJsPlugin()`, custom `rewriteComfyImports`, `cleanPlugin`
- **Build**: Output to `../dist/comfyui_frontend_react_extension_template_ext/`
- **Externals**: Mark `/scripts/app.js` and `/scripts/api.js` as external (provided by ComfyUI at runtime)
- **Development**: Rewrites external imports to `http://127.0.0.1:8188/` for dev server

### Linting
- **ESLint Config**: Uses `js.configs.recommended`, `tseslint.configs.recommended`, `reactHooks`, `reactRefresh`
- **Files**: Lints `**/*.{ts,tsx}` in `ui/` directory
- **Globals**: Browser globals enabled
- **ECMA Version**: 2020

## Key Patterns

### Extension Registration
```typescript
import { comfy } from "./utils/comfy";
comfy.registerExtension({
  name: "project.ExtensionName",
  async beforeRegisterNodeDef(nodeType: any) {
    // Hook into node creation
    if (nodeType.comfyClass === "MyNode") {
      const onNodeCreated = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function (...args: unknown[]) {
        const r = onNodeCreated?.apply(this, args);
        // Add widgets or modify node here
        this.addWidget("button", "My Button", "Click", () => {
          // Button click handler
        });
        return r;
      };
    }
  },
  async setup() { /* init logic */ },
  bottomPanelTabs: [{ id, title, type, render }],
});
```

### Component Mounting in Panel
```typescript
render: (el) => {
  const container = document.createElement("div");
  container.id = "unique-id";
  el.appendChild(container);
  ReactDOM.createRoot(container).render(<React.StrictMode><App /></React.StrictMode>);
}
```

### Lazy Loading
```typescript
const App = await React.lazy(() => import("./App"));
```

### Python Backend Patterns
```python
# Use print statements for logging with descriptive prefix
print(f"[ExtensionName] workspace: {workspace_path}")
print(f"[ExtensionName] WARNING: dist directory not found")

# Use try-catch for optional config loading
try:
    from comfy_config import config_parser
    project_config = config_parser.extract_node_configuration(workspace_path)
except Exception as e:
    print(f"[ExtensionName] Could not load config: {e}")
```

### Dialog Management Patterns
```typescript
// Create singleton root for dialogs
let dialogRoot: ReactDOM.Root | null = null;

export function openDialog() {
  if (!dialogRoot) {
    const container = document.createElement("div");
    container.id = "unique-dialog-container";
    document.body.appendChild(container);
    dialogRoot = ReactDOM.createRoot(container);
  }

  const handleClose = () => {
    dialogRoot?.render(<React.StrictMode><Dialog visible={false} onClose={() => {}} /></React.StrictMode>);
  };

  dialogRoot.render(<React.StrictMode><Dialog visible={true} onClose={handleClose} /></React.StrictMode>);
}

// Enhanced dialog with multiple modes
export function openCounterDialog(title?: string, message?: string, mode?: "counter" | "message") {
  if (!dialogRoot) {
    const container = document.createElement("div");
    container.id = "counter-dialog-container";
    document.body.appendChild(container);
    dialogRoot = ReactDOM.createRoot(container);
  }

  const handleClose = () => {
    dialogRoot?.render(
      React.createElement(React.StrictMode, null,
        React.createElement(CounterDialog, { visible: false, onClose: () => {}, mode })
      )
    );
  };

  dialogRoot.render(
    React.createElement(React.StrictMode, null,
      React.createElement(CounterDialog, { visible: true, onClose: handleClose, title, message, mode })
    )
  );
}
```

### Component Style Object Pattern
```typescript
const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "1rem",
    display: "flex",
    gap: "1rem",
  },
  // Use CSS variables with fallbacks for theme-aware styling
  button: {
    backgroundColor: "var(--primary-background, var(--color-accent-blue, #3b82f6))",
    color: "var(--text-primary, #111827)",
  },
};
```

### Creating Nodes with Widgets

**Python Backend (`__init__.py`)**:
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

**Frontend Extension (`main.tsx`)**:
```typescript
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
}
```

