import { useState } from "react";
import StarRating from "./StarRating";

export default function ApartmentModal({ apartment, onClose }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const reviews = JSON.parse(localStorage.getItem("reviews") || "[]")
    .filter(r => r.apartmentId === apartment.id);

  const submitReview = () => {
    if (!rating || !comment) return;

    const all = JSON.parse(localStorage.getItem("reviews") || "[]");

    all.push({
      id: Date.now(),
      apartmentId: apartment.id,
      user: JSON.parse(localStorage.getItem("currentUser")).name,
      rating,
      comment
    });

    localStorage.setItem("reviews", JSON.stringify(all));

    setRating(0);
    setComment("");
    window.location.reload(); // simple refresh for lab
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <img src={apartment.image} />

        <h2>{apartment.name}</h2>
        <p>{apartment.description}</p>
        <p><b>${apartment.price}/mo</b></p>

        <hr />

        <h3>Reviews</h3>

        {reviews.map(r => (
          <div key={r.id} className="review">
            <b>{r.user}</b>
            <p>{"★".repeat(r.rating)}</p>
            <p>{r.comment}</p>
          </div>
        ))}

        <hr />

        <div className="review-box">

  <h3 className="section-title">Write a review</h3>

  <StarRating rating={rating} setRating={setRating} />

  <textarea
    className="review-input"
    placeholder="Share your experience..."
    value={comment}
    onChange={(e) => setComment(e.target.value)}
  />

  <button className="btn modern-btn" onClick={submitReview}>
    Post Review
  </button>

</div>

      </div>
    </div>
  );
}