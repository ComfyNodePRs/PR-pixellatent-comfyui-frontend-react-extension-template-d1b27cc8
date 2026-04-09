import React from "react";
import ReactDOM from "react-dom/client";
import CounterDialog from "../components/CounterDialog";

let dialogRoot: ReactDOM.Root | null = null;

export function openCounterDialog(
  title?: string,
  message?: string,
  mode?: "counter" | "message",
) {
  if (!dialogRoot) {
    const container = document.createElement("div");
    container.id = "counter-dialog-container";
    document.body.appendChild(container);
    dialogRoot = ReactDOM.createRoot(container);
  }

  const handleClose = () => {
    dialogRoot?.render(
      React.createElement(
        React.StrictMode,
        null,
        React.createElement(CounterDialog, {
          visible: false,
          onClose: () => {},
          mode: mode || "counter",
        }),
      ),
    );
  };

  dialogRoot.render(
    React.createElement(
      React.StrictMode,
      null,
      React.createElement(CounterDialog, {
        visible: true,
        onClose: handleClose,
        title,
        message,
        mode: mode || "counter",
      }),
    ),
  );
}
