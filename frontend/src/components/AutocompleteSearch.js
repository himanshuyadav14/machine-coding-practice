import { useEffect, useRef, useState } from "react";

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
};

export const AutocompleteSearch = () => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const memo = useRef({});
  const debouncedInput = useDebounce(input, 300);

  useEffect(() => {
    if (!debouncedInput.trim()) {
      setResults([]);
      return;
    }
    const fetchData = async () => {
      try {
        if (debouncedInput in memo.current) {
          setResults(memo.current[debouncedInput]);
          return;
        }
        setLoading(true);
        const data = await fetch(
          `https://dummyjson.com/products/search?q=${debouncedInput}`,
        );
        const json = await data.json();
        setResults(json.products);
        memo.current[debouncedInput] = json.products;
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [debouncedInput]);

  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ maxWidth: "400px", margin: "auto", position: "relative" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onFocus={() => setShowResults(true)}
        onBlur={() => setShowResults(false)}
        placeholder="Search products..."
        style={{ width: "100%", padding: "10px", fontSize: "16px" }}
      />
      {showResults && (
        <div
          style={{
            border: "1px solid #ddd",
            maxHeight: "300px",
            overflowY: "scroll",
            background: "#fff",
            position: "absolute",
            width: "100%",
            zIndex: 10,
          }}
        >
          {loading && <div style={{ padding: "10px" }}>Loading...</div>}
          {!loading && results.length === 0 && input.trim() && (
            <div style={{ padding: "10px" }}>No results found</div>
          )}
          {results.map((result) => (
            <div
              key={result.id}
              onMouseDown={() => {
                setInput(result.title);
                setShowResults(false);
              }}
              style={{
                padding: "10px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
              {result.title} — ${result.price}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
