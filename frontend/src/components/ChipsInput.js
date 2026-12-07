import { useState } from "react";

export const ChipsInput = () => {
  const [input, setInput] = useState("");
  const [chips, setChips] = useState([]);
  const [highlightedChip, setHighlightedChip] = useState(null);

  const handleAddChips = (e) => {
    if (e.key === "Enter" && input.trim().length !== 0) {
      const value = input.trim();
      if (chips.includes(value)) {
        setHighlightedChip(value);
        setTimeout(() => setHighlightedChip(null), 2000);
        return;
      }
      setChips((prev) => [...prev, value]);
      setInput("");
    }
    if (e.key === "Backspace" && input.length === 0) {
      setChips(chips.slice(0, -1));
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleAddChips}
        placeholder="Type and press Enter..."
        style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
      />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {chips.map((chip) => (
          <span key={chip} style={{ padding: "4px 10px", borderRadius: "20px", background: "#333", color: "#fff", border: highlightedChip === chip ? "2px solid red" : "2px solid transparent", display: "inline-flex", alignItems: "center", gap: "6px" }}>
            {chip}
            <span onClick={() => setChips(chips.filter((c) => c !== chip))} style={{ cursor: "pointer" }}>×</span>
          </span>
        ))}
      </div>
    </div>
  );
};
