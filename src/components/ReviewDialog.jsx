import { useState } from "react";
import StarRating from "./StarRating";

export default function ReviewDialog({ apartmentId, onClose }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const submit = () => {
    if (!rating || !comment) return;

    const reviews = JSON.parse(localStorage.getItem("reviews") || "[]");

    reviews.push({
      id: Date.now(),
      apartmentId,
      user: JSON.parse(localStorage.getItem("currentUser")).name,
      rating,
      comment
    });

    localStorage.setItem("reviews", JSON.stringify(reviews));
    onClose();
  };

  return (
    <div className="modal">
      <h3>Write Review</h3>

      <StarRating rating={rating} setRating={setRating} />

      <textarea onChange={e => setComment(e.target.value)} />

      <button className="btn" onClick={submit}>Submit</button>
      <button onClick={onClose}>Close</button>
    </div>
  );
}