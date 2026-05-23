// Reviews.js
import React, { useState, useEffect } from "react";
import api from "../api";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");

  // Fetch reviews
  useEffect(() => {
    const fetchReviews = async () => {
      const response = await api.get("/reviews");
      setReviews(response.data);
    };
    fetchReviews();
  }, []);

  // Add new review
  const addReview = async () => {
    await api.post("/reviews", { content: newReview });
    alert("Review added!");
  };

  return (
    <div>
      <h2>Reviews</h2>
      <ul>
        {reviews.map((r) => (
          <li key={r.id}>{r.content}</li>
        ))}
      </ul>
      <input
        type="text"
        placeholder="Write a review..."
        onChange={(e) => setNewReview(e.target.value)}
      />
      <button onClick={addReview}>Submit</button>
    </div>
  );
}

export default Reviews;
