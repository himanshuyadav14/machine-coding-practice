import { useState, useEffect } from "react";

export const ModalDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <button onClick={() => setIsOpen(true)} style={{ padding: "10px 20px", cursor: "pointer" }}>Open Modal</button>
      {isOpen && (
        <div onClick={() => setIsOpen(false)} style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(0,0,0,0.7)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", padding: "30px", borderRadius: "10px", minWidth: "300px", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <h3 style={{ margin: 0 }}>Modal Title</h3>
              <button onClick={() => setIsOpen(false)} style={{ cursor: "pointer", border: "none", background: "none", fontSize: "20px" }}>×</button>
            </div>
            <p>This is the modal content. Click outside or press ESC to close.</p>
          </div>
        </div>
      )}
    </div>
  );
};
