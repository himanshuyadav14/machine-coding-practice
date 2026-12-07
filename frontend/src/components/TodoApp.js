import { useMemo, useState } from "react";

export const TodoApp = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [editID, setEditID] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");

  const handleAdd = () => {
    const value = input.trim();
    if (!value) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), name: value, completed: false },
    ]);
    setInput("");
  };

  const handleDelete = (id) =>
    setTodos((prev) => prev.filter((t) => t.id !== id));
  const handleComplete = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  const handleEdit = (id, text) => {
    setEditID(id);
    setEditText(text);
  };
  const handleSave = (id) => {
    if (!editText.trim()) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name: editText.trim() } : t)),
    );
    setEditID(null);
    setEditText("");
  };

  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [filter, todos]);

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <div style={{ display: "flex", gap: "8px", marginBottom: "15px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Add todo..."
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={handleAdd}>Add</button>
      </div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "15px" }}>
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontWeight: filter === f ? "bold" : "normal",
              padding: "6px 12px",
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTodos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px",
              border: "1px solid #eee",
              marginBottom: "6px",
              borderRadius: "6px",
            }}
          >
            {editID === todo.id ? (
              <input
                autoFocus
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSave(todo.id);
                  if (e.key === "Escape") setEditID(null);
                }}
                onBlur={() => setEditID(null)}
                style={{ flex: 1, padding: "4px" }}
              />
            ) : (
              <span
                onClick={() => handleComplete(todo.id)}
                style={{
                  flex: 1,
                  textDecoration: todo.completed ? "line-through" : "none",
                  cursor: "pointer",
                  opacity: todo.completed ? 0.5 : 1,
                }}
              >
                {todo.name}
              </span>
            )}
            <span
              onClick={() => handleEdit(todo.id, todo.name)}
              style={{ cursor: "pointer" }}
            >
              ✏️
            </span>
            <span
              onClick={() => handleDelete(todo.id)}
              style={{ cursor: "pointer" }}
            >
              🗑️
            </span>
          </li>
        ))}
      </ul>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "10px",
        }}
      >
        <span>{todos.filter((t) => !t.completed).length} items left</span>
        <button onClick={() => setTodos(todos.filter((t) => !t.completed))}>
          Clear Completed
        </button>
      </div>
    </div>
  );
};
