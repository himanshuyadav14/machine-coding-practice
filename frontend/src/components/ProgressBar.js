import { useState, useEffect } from "react";

const getColor = (value) => {
  if (value <= 30) return "red";
  if (value <= 60) return "yellow";
  return "green";
};

export const ProgressBar = () => {
  const [progress, setProgress] = useState(0);
  const [autoFilling, setAutoFilling] = useState(false);

  useEffect(() => {
    if (!autoFilling) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { setAutoFilling(false); return 100; }
        return p + 10;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [autoFilling]);

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <div style={{ position: "relative", border: "1px solid black", borderRadius: "20px", height: "30px", overflow: "hidden", marginBottom: "15px" }}>
        <div style={{ backgroundColor: getColor(progress), width: `${progress}%`, height: "100%", transition: "width 0.3s ease, background-color 0.3s ease" }} />
        <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", fontWeight: "bold" }}>
          {progress}%
        </span>
      </div>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => { setProgress(0); setAutoFilling(true); }}>Auto Fill</button>
        <button onClick={() => setProgress((p) => Math.min(p + 10, 100))}>+10</button>
        <button onClick={() => setProgress((p) => Math.max(0, p - 10))}>-10</button>
        <button onClick={() => { setProgress(0); setAutoFilling(false); }}>Reset</button>
      </div>
    </div>
  );
};
