import { useEffect, useMemo, useState } from "react";

// const getPageNumbers = (currentPage, totalPages) => {
//   const pagesSet = new Set();
//   pagesSet.add(1);
//   for (let i = currentPage - 1; i <= currentPage + 1; i++) {
//     if (i >= 1 && i <= totalPages) pagesSet.add(i);
//   }
//   pagesSet.add(totalPages);
//   const pagesArray = Array.from(pagesSet).sort((a, b) => a - b);
//   const pages = [];
//   for (let i = 0; i < pagesArray.length; i++) {
//     if (i > 0 && pagesArray[i] - pagesArray[i - 1] > 1) pages.push("...");
//     pages.push(pagesArray[i]);
//   }
//   return pages;
// };

function getPageNumbers(currentPage, totalPages) {
  const newPages = [];
  newPages.push(1);

  //add ...
  if (currentPage > 3) newPages.push("...");

  for (let i = currentPage - 1; i <= currentPage + 1; i++) {
    if (i > 1 && i < totalPages) newPages.push(i);
  }

  // add ...
  if (currentPage < totalPages - 2) newPages.push("...");

  if (totalPages > 1 && !newPages.includes(totalPages))
    newPages.push(totalPages);

  return newPages;
}

export const Pagination = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await fetch("https://dummyjson.com/products?limit=100");
        const json = await data.json();
        setProducts(json.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const TOTAL_PAGES = Math.ceil(products.length / pageSize);
  const currentProducts = useMemo(() => {
    return products.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  }, [currentPage, products, pageSize]);

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  const pages = getPageNumbers(currentPage, TOTAL_PAGES);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <label htmlFor="pageSize">Items per page: </label>
        <select id="pageSize" value={pageSize} onChange={handlePageSizeChange}>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {currentProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              borderRadius: "8px",
              width: "150px",
            }}
          >
            <div style={{ fontWeight: "bold" }}>{product.title}</div>
            <div style={{ color: "#555" }}>${product.price}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "15px",
          alignItems: "center",
        }}
      >
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          Prev
        </button>
        {pages.map((page, i) =>
          page === "..." ? (
            <span key={i}>...</span>
          ) : (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              style={{ fontWeight: currentPage === page ? "bold" : "normal" }}
            >
              {page}
            </button>
          ),
        )}
        <button
          disabled={currentPage === TOTAL_PAGES}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};
