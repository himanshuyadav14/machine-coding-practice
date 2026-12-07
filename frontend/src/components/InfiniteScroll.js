import { useState, useEffect, useRef } from "react";

export const InfiniteScroll = () => {
  const observerRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const limit = 10;
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
        const json = await data.json();
        setProducts((prev) => [...prev, ...json.products]);
        setHasMore(json.products.length > 0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [skip]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore && !loading) {
        setSkip((prev) => prev + limit);
      }
    });
    const current = observerRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, [hasMore, loading]);

  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {products.map((product, index) => (
          <div key={`${index}-${product.id}`} ref={index === products.length - 1 ? observerRef : null} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "12px", width: "150px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", background: "#fff" }}>
            <div style={{ fontWeight: "bold", marginBottom: "5px", fontSize: "13px" }}>{product.title}</div>
            <div style={{ color: "#555", fontSize: "13px" }}>${product.price}</div>
          </div>
        ))}
      </div>
      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {!hasMore && <p style={{ textAlign: "center" }}>No more products</p>}
    </div>
  );
};
