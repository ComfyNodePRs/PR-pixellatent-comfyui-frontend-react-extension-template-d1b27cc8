import { useState } from "react";
import CounterDialog from "./CounterDialog";

export default function CounterSidebar() {
  const [showDialog, setShowDialog] = useState(false);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Counter Sidebar</h3>
      <p style={styles.description}>
        Open the counter dialog to interact with the counter.
      </p>
      <button
        className="p-button p-button-primary"
        style={styles.button}
        onClick={() => setShowDialog(true)}
      >
        Open Counter Dialog
      </button>

      <CounterDialog
        visible={showDialog}
        onClose={() => setShowDialog(false)}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  title: {
    margin: 0,
    fontSize: "1.125rem",
    fontWeight: "600",
    color: "var(--text-primary, var(--fg-color, #111827))",
  },
  description: {
    margin: 0,
    fontSize: "0.875rem",
    color: "var(--text-secondary, #6b7280)",
    lineHeight: "1.5",
  },
  button: {
    padding: "0.625rem 1.25rem",
    backgroundColor:
      "var(--primary-background, var(--color-accent-blue, #3b82f6))",
    border: "1px solid transparent",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.875rem",
    fontWeight: "500",
    transition: "all 0.2s",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  },
};
