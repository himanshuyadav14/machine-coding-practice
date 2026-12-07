import { useState } from "react";

export const StarRating = ({ maxStars = 5 }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
        {[...Array(maxStars)].map((_, i) => (
          <span
            key={i + 1}
            onClick={() => setRating(i + 1)}
            onMouseEnter={() => setHoverRating(i + 1)}
            onMouseLeave={() => setHoverRating(0)}
            style={{ fontSize: "36px", cursor: "pointer", color: i < (hoverRating || rating) ? "#f5a623" : "#ccc" }}
          >
            {i < (hoverRating || rating) ? "★" : "☆"}
          </span>
        ))}
      </div>
      <p>{rating > 0 ? `You rated: ${rating}/${maxStars}` : "Click to rate"}</p>
    </div>
  );
};
