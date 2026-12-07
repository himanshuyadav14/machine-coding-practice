import { useState } from "react";
import { Accordion } from "./components/Accordion";
import { AutocompleteSearch } from "./components/AutocompleteSearch";
import { ChipsInput } from "./components/ChipsInput";
import { CountdownTimer } from "./components/CountdownTimer";
import { DragAndDrop } from "./components/DragAndDrop";
import { FetchWithRetry } from "./components/FetchWithRetry";
import { InfiniteScroll } from "./components/InfiniteScroll";
import { KanbanBoard } from "./components/KanbanBoard";
import { ModalDialog } from "./components/ModalDialog";
import { MultiStepForm } from "./components/MultiStepForm";
import { NestedCheckbox } from "./components/NestedCheckbox";
import { OTPInput } from "./components/OTPInput";
import { Pagination } from "./components/Pagination";
import { ProgressBar } from "./components/ProgressBar";
import { StarRating } from "./components/StarRating";
import { Stopwatch } from "./components/Stopwatch";
import { ToastNotification } from "./components/ToastNotification";
import { TodoApp } from "./components/TodoApp";
import { TrafficLight } from "./components/TrafficLight";

const components = [
  { id: 1, name: "Multi-step Form", component: <MultiStepForm /> },
  { id: 2, name: "Pagination", component: <Pagination /> },
  { id: 3, name: "Autocomplete Search", component: <AutocompleteSearch /> },
  { id: 4, name: "Progress Bar", component: <ProgressBar /> },
  { id: 5, name: "OTP Input", component: <OTPInput numberOfDigits={4} /> },
  { id: 6, name: "Chips Input", component: <ChipsInput /> },
  { id: 7, name: "Accordion", component: <Accordion /> },
  { id: 8, name: "Todo App", component: <TodoApp /> },
  { id: 9, name: "Nested Checkbox", component: <NestedCheckbox /> },
  { id: 10, name: "Traffic Light", component: <TrafficLight /> },
  { id: 11, name: "Stopwatch", component: <Stopwatch /> },
  { id: 12, name: "Countdown Timer", component: <CountdownTimer /> },
  { id: 13, name: "Fetch With Retry", component: <FetchWithRetry /> },
  { id: 14, name: "Star Rating", component: <StarRating maxStars={5} /> },
  { id: 15, name: "Toast Notification", component: <ToastNotification /> },
  { id: 16, name: "Modal Dialog", component: <ModalDialog /> },
  { id: 17, name: "Infinite Scroll", component: <InfiniteScroll /> },
  { id: 18, name: "Drag & Drop", component: <DragAndDrop /> },
  { id: 19, name: "Kanban Board", component: <KanbanBoard /> },
];

export default function App() {
  const [active, setActive] = useState(null);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🧩 Machine Coding Practice</h1>
      {!active ? (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          {components.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c)}
              style={{
                padding: "12px 20px",
                borderRadius: "8px",
                border: "2px solid #333",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "bold",
                background: "#fff",
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setActive(null)}
            style={{
              marginBottom: "20px",
              cursor: "pointer",
              padding: "8px 16px",
            }}
          >
            ← Back
          </button>
          <h2 style={{ textAlign: "center" }}>{active.name}</h2>
          {active.component}
        </div>
      )}
    </div>
  );
}
