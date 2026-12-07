import { useState, useEffect } from "react";

const TIMINGS = { red: 3000, yellow: 1000, green: 2000 };
const NEXT = { red: "yellow", yellow: "green", green: "red" };

export const TrafficLight = () => {
  const [light, setLight] = useState("red");

  useEffect(() => {
    const timer = setTimeout(() => setLight(NEXT[light]), TIMINGS[light]);
    return () => clearTimeout(timer);
  }, [light]);

  const lights = [
    { color: "red", activeClass: "red" },
    { color: "yellow", activeClass: "yellow" },
    { color: "green", activeClass: "green" },
  ];

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#333", padding: "15px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {lights.map(({ color }) => (
          <div key={color} style={{ width: "60px", height: "60px", borderRadius: "50%", background: light === color ? color : "#555" }} />
        ))}
      </div>
    </div>
  );
};
