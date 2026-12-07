import { useState } from "react";

const fetchWithAutoRetry = async (fetcher, count) => {
  try {
    const data = await fetcher();
    return data;
  } catch (err) {
    if (count === 0) throw err;
    return fetchWithAutoRetry(fetcher, count - 1);
  }
};

export const FetchWithRetry = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const exampleFetcher = async () => {
    setAttempts((p) => p + 1);
    const success = Math.random() > 0.7;
    if (!success) throw new Error("Fetcher failed");
    return "✅ Success!";
  };

  const handleFetch = async () => {
    setLoading(true);
    setResult(null);
    setAttempts(0);
    try {
      const data = await fetchWithAutoRetry(exampleFetcher, 3);
      setResult(data);
    } catch (err) {
      setResult("❌ Failed after 3 retries");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <p>Fetcher has 30% success rate. Max 3 retries.</p>
      <button onClick={handleFetch} disabled={loading}>{loading ? "Fetching..." : "Fetch with Auto Retry"}</button>
      {result && <p style={{ fontSize: "18px", marginTop: "15px" }}>{result}</p>}
      {attempts > 0 && <p>Attempts made: {attempts}</p>}
    </div>
  );
};
