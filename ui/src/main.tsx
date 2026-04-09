import React from "react";
import ReactDOM from "react-dom/client";
import { comfy } from "./utils/comfy";
import "./App.css";

// For Code Splitting
const CounterSidebar = await React.lazy(
  () => import("./components/CounterSidebar"),
);
const App = await React.lazy(() => import("./App"));

comfy.registerExtension({
  name: "template.ComfyUIFrontendReactExtension",

  async beforeRegisterNodeDef(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    nodeType: any,
  ) {
    if (nodeType.comfyClass === "ButtonNode") {
      const onNodeCreated = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = function (...args: unknown[]) {
        const r = onNodeCreated?.apply(this, args);

        this.addWidget("button", "Open Modal", "Open", () => {
          import("./utils/counter-dialog.ts").then(
            (module: {
              openCounterDialog: (
                title?: string,
                message?: string,
                mode?: "counter" | "message",
              ) => void;
            }) => {
              module.openCounterDialog();
            },
          );
        });

        return r;
      };
    }
  },

  async setup() {
    comfy.extensionManager.toast.add({
      severity: "success",
      summary: "Hello World!",
      detail: "This is ComfyUI Frontend React Extension Template.",
    });

    // Register Sidebar Tab
    comfy.extensionManager.registerSidebarTab({
      id: "counter-sidebar",
      icon: "pi pi-calculator",
      title: "Counter",
      tooltip: "Counter Dialog",
      type: "custom",
      render: (el) => {
        const container = document.createElement("div");
        container.id = "counter-sidebar";
        el.appendChild(container);

        ReactDOM.createRoot(container).render(
          <React.StrictMode>
            <CounterSidebar />
          </React.StrictMode>,
        );
      },
    });
  },

  // Bottom Panel Tabs
  bottomPanelTabs: [
    {
      id: "counter-bottom-panel",
      title: "Counter Panel",
      type: "custom",
      render: (el) => {
        const container = document.createElement("div");
        container.id = "counter-bottom-panel";
        el.appendChild(container);

        ReactDOM.createRoot(container).render(
          <React.StrictMode>
            <App />
          </React.StrictMode>,
        );
      },
    },
  ],

  // Commands for Top Bar Menu
  commands: [
    {
      id: "counter.open-dialog",
      label: "Open Counter Dialog",
      icon: "pi pi-calculator",
      function: async () => {
        const { openCounterDialog } = await import("./utils/counter-dialog");
        openCounterDialog();
      },
    },
  ],

  // Top Bar Menu
  menuCommands: [
    {
      path: ["Counter", "Actions"],
      commands: ["counter.open-dialog"],
    },
  ],
});
