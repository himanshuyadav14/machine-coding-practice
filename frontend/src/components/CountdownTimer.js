import { useState, useEffect } from "react";

export const CountdownTimer = () => {
  const [time, setTime] = useState(0);
  const [inputTime, setInputTime] = useState(10);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    if (time <= 0) { setIsRunning(false); return; }
    const timer = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [isRunning, time]);

  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ fontSize: "48px" }}>{time}s</h1>
      <div style={{ marginBottom: "15px" }}>
        <input type="number" value={inputTime} onChange={(e) => setInputTime(Number(e.target.value))} style={{ padding: "8px", width: "80px", marginRight: "10px" }} />
      </div>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={() => { setTime(inputTime); setIsRunning(true); }}>Start</button>
        <button onClick={() => setIsRunning(false)}>Pause</button>
        <button onClick={() => { setTime(0); setIsRunning(false); }}>Reset</button>
      </div>
    </div>
  );
};
