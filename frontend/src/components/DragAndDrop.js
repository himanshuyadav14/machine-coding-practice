import { useState } from "react";

const initialItems = [
  { id: 1, text: "Item 1" },
  { id: 2, text: "Item 2" },
  { id: 3, text: "Item 3" },
  { id: 4, text: "Item 4" },
  { id: 5, text: "Item 5" },
];

export const DragAndDrop = () => {
  const [items, setItems] = useState(initialItems);
  const [dragId, setDragId] = useState(null);

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <div style={{ border: "2px solid #333", borderRadius: "12px", padding: "10px" }}>
        {items.map((item) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => setDragId(item.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              const draggedItem = items.find((i) => i.id === dragId);
              const targetIndex = items.findIndex((i) => i.id === item.id);
              const newItems = items.filter((i) => i.id !== dragId);
              newItems.splice(targetIndex, 0, draggedItem);
              setItems(newItems);
            }}
            style={{ border: "1px solid #ddd", borderRadius: "8px", margin: "8px", padding: "12px", background: dragId === item.id ? "#f0f0f0" : "#fff", cursor: "grab", textAlign: "center", userSelect: "none" }}
          >
            ☰ {item.text}
          </div>
        ))}
      </div>
    </div>
  );
};
