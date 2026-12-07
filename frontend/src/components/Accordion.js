import { useState } from "react";

const accordionData = [
  {
    id: 1,
    title: "What is React?",
    content: "React is a JavaScript library for building UIs.",
  },
  {
    id: 2,
    title: "What is JSX?",
    content: "JSX is a syntax extension for JavaScript.",
  },
  {
    id: 3,
    title: "What is useState?",
    content: "useState is a React hook for managing state.",
  },
  {
    id: 4,
    title: "What is useEffect?",
    content: "useEffect is a React hook for side effects.",
  },
];

export const Accordion = ({ allowMultiple = true }) => {
  const [open, setOpen] = useState(allowMultiple ? [] : null);

  const isOpened = (id) => (allowMultiple ? open.includes(id) : open === id);
  console.log(open);

  const handleClick = (id) => {
    if (allowMultiple) {
      setOpen((prev) =>
        prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id],
      );
    } else {
      setOpen((prev) => (prev === id ? null : id));
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <div style={{ marginBottom: "10px" }}>
        {/* <label>
          <input
            type="checkbox"
            onChange={(e) => {
              setOpen(e.target.checked ? [] : null);
            }}
          />{" "}
          Allow Multiple
        </label> */}
      </div>
      {accordionData.map((item) => (
        <div
          key={item.id}
          style={{
            marginBottom: "8px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <div
            onClick={() => handleClick(item.id)}
            style={{
              padding: "12px",
              cursor: "pointer",
              background: "#f4f4f4",
              fontWeight: "bold",
              color: isOpened(item.id) ? "blue" : "black",
            }}
          >
            {item.title} {isOpened(item.id) ? "▲" : "▼"}
          </div>
          <div
            style={{
              maxHeight: isOpened(item.id) ? "200px" : "0px",
              overflow: "hidden",
              transition: "max-height 0.3s ease",
              padding: isOpened(item.id) ? "12px" : "0px",
            }}
          >
            {item.content}
          </div>
        </div>
      ))}
    </div>
  );
};
