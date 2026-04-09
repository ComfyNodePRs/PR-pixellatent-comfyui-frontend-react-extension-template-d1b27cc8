import { useState } from "react";

interface CounterDialogProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  mode?: "counter" | "message";
}

export default function CounterDialog({
  visible,
  onClose,
  title = "Counter Dialog",
  message = "",
  mode = "counter",
}: CounterDialogProps) {
  const [count, setCount] = useState(0);
  const [hoverState, setHoverState] = useState({
    decrease: false,
    increase: false,
    reset: false,
    close: false,
  });

  if (!visible) return null;

  return (
    <div className="p-dialog-mask" style={styles.mask}>
      <div className="p-dialog" style={styles.dialog}>
        <div className="p-dialog-header" style={styles.header}>
          <span className="p-dialog-title" style={styles.title}>
            {title}
          </span>
          <button
            className="p-dialog-close"
            style={{
              ...styles.closeButton,
            }}
            onClick={onClose}
            onMouseEnter={() => setHoverState({ ...hoverState, close: true })}
            onMouseLeave={() => setHoverState({ ...hoverState, close: false })}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="p-dialog-content" style={styles.content}>
          {mode === "counter" ? (
            <div style={styles.counterContainer}>
              <p style={styles.label}>Current Count:</p>
              <div style={styles.counterValue}>{count}</div>
              <div style={styles.buttonGroup}>
                <button
                  className="p-button p-button-secondary"
                  style={{
                    ...styles.button,
                    ...styles.secondaryButton,
                  }}
                  onClick={() => setCount(count - 1)}
                  onMouseEnter={() =>
                    setHoverState({ ...hoverState, decrease: true })
                  }
                  onMouseLeave={() =>
                    setHoverState({ ...hoverState, decrease: false })
                  }
                >
                  Decrease
                </button>
                <button
                  className="p-button p-button-primary"
                  style={{
                    ...styles.button,
                    ...styles.primaryButton,
                  }}
                  onClick={() => setCount(count + 1)}
                  onMouseEnter={() =>
                    setHoverState({ ...hoverState, increase: true })
                  }
                  onMouseLeave={() =>
                    setHoverState({ ...hoverState, increase: false })
                  }
                >
                  Increase
                </button>
              </div>
              <button
                className="p-button p-button-text"
                style={{
                  ...styles.textButton,
                }}
                onClick={() => setCount(0)}
                onMouseEnter={() =>
                  setHoverState({ ...hoverState, reset: true })
                }
                onMouseLeave={() =>
                  setHoverState({ ...hoverState, reset: false })
                }
              >
                Reset
              </button>
            </div>
          ) : (
            <div style={styles.messageContainer}>
              <p style={styles.message}>{message}</p>
              <div style={styles.buttonContainer}>
                <button
                  className="p-button p-button-primary"
                  style={styles.primaryButton}
                  onClick={onClose}
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  mask: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  dialog: {
    backgroundColor: "var(--dialog-surface, var(--base-background, #ffffff))",
    borderRadius: "6px",
    boxShadow:
      "var(--interface-panel-box-shadow, 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04))",
    minWidth: "400px",
    maxWidth: "90vw",
    maxHeight: "90vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.5rem",
    borderBottom:
      "1px solid var(--border-color, var(--p-border-color, #e5e7eb))",
  },
  title: {
    fontSize: "1.125rem",
    fontWeight: "600",
    color: "var(--text-primary, var(--fg-color, #111827))",
    margin: 0,
  },
  closeButton: {
    background: "none",
    border: "none",
    color: "var(--text-secondary, #374151)",
    cursor: "pointer",
    fontSize: "1.5rem",
    fontWeight: "300",
    lineHeight: 1,
    padding: "0",
    width: "2rem",
    height: "2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    transition: "background-color 0.2s, color 0.2s",
  },
  content: {
    padding: "1.5rem",
  },
  counterContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.5rem",
  },
  label: {
    margin: 0,
    fontSize: "1rem",
    color: "var(--text-primary, var(--fg-color, #374151))",
    fontWeight: "500",
  },
  counterValue: {
    fontSize: "4rem",
    fontWeight: "700",
    color: "var(--text-primary, var(--fg-color, #111827))",
    fontFamily: "monospace",
    padding: "1rem 2rem",
    backgroundColor: "var(--secondary-background, #f3f4f6)",
    borderRadius: "8px",
    minWidth: "200px",
    textAlign: "center",
    border: "2px solid var(--border-color, var(--p-border-color, #e5e7eb))",
  },
  buttonGroup: {
    display: "flex",
    gap: "1rem",
    width: "100%",
    justifyContent: "center",
  },
  button: {
    padding: "0.625rem 1.25rem",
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
  primaryButton: {
    backgroundColor:
      "var(--primary-background, var(--color-accent-blue, #3b82f6))",
    color: "#ffffff",
  },
  secondaryButton: {
    backgroundColor: "var(--button-surface, #6b7280)",
    color: "var(--button-surface-contrast, #ffffff)",
  },
  textButton: {
    background: "none",
    border: "none",
    color: "var(--text-secondary, #374151)",
    cursor: "pointer",
    fontSize: "0.875rem",
    fontWeight: "600",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    transition: "all 0.2s",
  },
  messageContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  message: {
    margin: 0,
    fontSize: "1rem",
    color: "var(--text-primary, var(--fg-color, #374151))",
    lineHeight: "1.5",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "flex-end",
  },
};
