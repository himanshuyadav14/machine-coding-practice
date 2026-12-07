import { useState } from "react";

const columns = [
  { key: "todo", label: "📋 Todo" },
  { key: "inprogress", label: "🔄 In Progress" },
  { key: "done", label: "✅ Done" },
];

export const KanbanBoard = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Task 1", status: "todo" },
    { id: 2, title: "Task 2", status: "inprogress" },
    { id: 3, title: "Task 3", status: "done" },
  ]);
  const [input, setInput] = useState("");
  const [draggedId, setDraggedId] = useState(null);

  const handleAdd = () => {
    if (!input.trim()) return;
    setTasks((prev) => [...prev, { id: Date.now(), title: input.trim(), status: "todo" }]);
    setInput("");
  };

  const handleDrop = (status) => {
    setTasks((prev) => prev.map((task) => task.id === draggedId ? { ...task, status } : task));
    setDraggedId(null);
  };

  const handleDelete = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "15px" }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleAdd()} placeholder="Add task..." style={{ flex: 1, padding: "8px" }} />
        <button onClick={handleAdd}>Add</button>
      </div>
      <div style={{ display: "flex", gap: "15px" }}>
        {columns.map((col) => (
          <div key={col.key} onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop(col.key)} style={{ flex: 1, minHeight: "300px", background: "#f4f4f4", padding: "12px", borderRadius: "8px" }}>
            <h3 style={{ marginTop: 0 }}>{col.label} ({tasks.filter((t) => t.status === col.key).length})</h3>
            {tasks.filter((t) => t.status === col.key).map((task) => (
              <div key={task.id} draggable onDragStart={() => setDraggedId(task.id)} style={{ background: "#fff", padding: "10px", margin: "8px 0", borderRadius: "6px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", cursor: "grab", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                {task.title}
                <span onClick={() => handleDelete(task.id)} style={{ cursor: "pointer", color: "red" }}>🗑️</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
