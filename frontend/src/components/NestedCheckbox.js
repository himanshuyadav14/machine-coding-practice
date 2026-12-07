import { useState } from "react";

const data = [
  {
    id: 1, label: "Engineering",
    children: [
      { id: 2, label: "Frontend", children: [{ id: 5, label: "React" }, { id: 6, label: "CSS" }] },
      { id: 3, label: "Backend", children: [{ id: 7, label: "Node.js" }, { id: 8, label: "MongoDB" }] },
      { id: 4, label: "DevOps", children: [{ id: 9, label: "Docker" }, { id: 10, label: "Kubernetes" }] },
    ],
  },
];

const CheckboxTree = ({ data, checkedMap, setCheckedMap }) => {
  const allChildChecked = (node) => {
    if (!node.children) return checkedMap[node.id] === true;
    return node.children.every((child) => allChildChecked(child));
  };

  const collectIds = (node) => {
    let ids = [node.id];
    if (node.children) node.children.forEach((child) => { ids = [...ids, ...collectIds(child)]; });
    return ids;
  };

  const handleCheck = (node) => {
    const isChecked = !allChildChecked(node);
    const ids = collectIds(node);
    setCheckedMap((prev) => {
      const updated = { ...prev };
      ids.forEach((id) => { updated[id] = isChecked; });
      return updated;
    });
  };

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 0" }}>
            <input type="checkbox" checked={allChildChecked(item)} onChange={() => handleCheck(item)} />
            <span>{item.label}</span>
          </div>
          {item.children && (
            <div style={{ marginLeft: "20px" }}>
              <CheckboxTree data={item.children} checkedMap={checkedMap} setCheckedMap={setCheckedMap} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export const NestedCheckbox = () => {
  const [checkedMap, setCheckedMap] = useState({});
  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <CheckboxTree data={data} checkedMap={checkedMap} setCheckedMap={setCheckedMap} />
    </div>
  );
};
