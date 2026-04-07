import React from "react";
import ReactDOM from "react-dom/client";
import CounterDialog from "../components/CounterDialog";

let dialogRoot: ReactDOM.Root | null = null;

export function openCounterDialog() {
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
      }),
    ),
  );
}
