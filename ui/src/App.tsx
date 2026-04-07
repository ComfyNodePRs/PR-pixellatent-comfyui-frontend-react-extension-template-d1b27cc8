import { useState } from "react";
import CounterDialog from "./components/CounterDialog";
export default function App() {
  const [count, setCount] = useState(0);
  const [showDialog, setShowDialog] = useState(false);

  return (
    <div style={{ padding: "10px" }}>
      <h3>React Example Bottom Panel</h3>
      <p>This is a demo of the Bottom Panel Tabs API.</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)} className="success-button">
        Increment
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <p>Open Dialog (Shared Component)</p>
        <button className="primary-button" onClick={() => setShowDialog(true)}>
          Open
        </button>
      </div>
      <CounterDialog
        visible={showDialog}
        onClose={() => setShowDialog(false)}
      />
    </div>
  );
}
