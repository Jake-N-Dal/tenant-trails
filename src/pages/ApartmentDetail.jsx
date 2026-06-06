import { useParams } from "react-router-dom";
import apartments from "../data/apartments";
import { useState } from "react";
import StarRating from "../components/StarRating";
import { useNavigate } from "react-router-dom";

export default function ApartmentDetail() {
  const { id } = useParams();
  const nav = useNavigate();

  const apartment = apartments.find(a => a.id === Number(id));

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const allReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
  const reviews = allReviews.filter(r => r.apartmentId == id);

  const submitReview = () => {
    if (!rating || !comment) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const updated = [
      ...allReviews,
      {
        id: Date.now(),
        apartmentId: Number(id),
        user: currentUser.name,
        rating,
        comment
      }
    ];

    localStorage.setItem("reviews", JSON.stringify(updated));

    setRating(0);
    setComment("");
    window.location.reload();
  };

  if (!apartment) {
  return <div>Apartment not found</div>;
}

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <div style={{ paddingBottom: 15 }}>
  <span
    onClick={() => nav("/dashboard")}
    style={{
      cursor: "pointer",
      color: "#4da6ff",
      fontWeight: 600
    }}
  >
    ← Back to Dashboard
  </span>
</div>
      <img
        src={apartment.image}
        style={{ width: "100%", borderRadius: 12 }}
      />

      <h2>{apartment.name}</h2>
      <p>{apartment.description}</p>

      <div className="review-box">
        <h3>AI Summary</h3>
        <p>
          This apartment is popular for its location and pricing.
          Tenants mention convenience and modern design.
        </p>
      </div>

      <h3>Reviews</h3>

      {reviews.map(r => (
        <div key={r.id} className="review">
          <b>{r.user}</b>
          <p>{"★".repeat(r.rating)}</p>
          <p>{r.comment}</p>
        </div>
      ))}

      <div className="review-box">
        <h3>Write Review</h3>

        <StarRating rating={rating} setRating={setRating} />

        <textarea
          className="review-input"
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button className="btn modern-btn" onClick={submitReview}>
          Submit Review
        </button>
      </div>
    </div>
  );
}