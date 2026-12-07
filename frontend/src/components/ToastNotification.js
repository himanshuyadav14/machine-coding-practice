import { useState } from "react";

const getColor = (type) => {
  if (type === "success") return "green";
  if (type === "error") return "red";
  if (type === "warning") return "orange";
  return "blue";
};

export const ToastNotification = () => {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const addToast = (message, type) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "20px" }}>
        <button onClick={() => addToast("Success!", "success")} style={{ background: "green", color: "#fff", padding: "8px 16px", border: "none", borderRadius: "6px", cursor: "pointer" }}>Success</button>
        <button onClick={() => addToast("Error!", "error")} style={{ background: "red", color: "#fff", padding: "8px 16px", border: "none", borderRadius: "6px", cursor: "pointer" }}>Error</button>
        <button onClick={() => addToast("Warning!", "warning")} style={{ background: "orange", color: "#fff", padding: "8px 16px", border: "none", borderRadius: "6px", cursor: "pointer" }}>Warning</button>
        <button onClick={() => addToast("Info!", "info")} style={{ background: "blue", color: "#fff", padding: "8px 16px", border: "none", borderRadius: "6px", cursor: "pointer" }}>Info</button>
      </div>
      <div style={{ position: "fixed", bottom: "20px", right: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
        {toasts.map((toast) => (
          <div key={toast.id} style={{ border: `3px solid ${getColor(toast.type)}`, padding: "10px 16px", borderRadius: "8px", background: "#fff", display: "flex", alignItems: "center", gap: "10px", minWidth: "200px", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
            <span style={{ flex: 1 }}>{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} style={{ cursor: "pointer", color: "red", border: "none", background: "none", fontSize: "16px" }}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
};
