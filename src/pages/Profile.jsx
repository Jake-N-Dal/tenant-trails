import { useEffect, useState } from "react";
import ReviewCard from "../components/ReviewCard";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("reviews") || "[]");
    setReviews(all.filter(r => r.user === user.name));
  }, []);

  const deleteReview = (id) => {
    const all = JSON.parse(localStorage.getItem("reviews") || "[]");
    const updated = all.filter(r => r.id !== id);

    localStorage.setItem("reviews", JSON.stringify(updated));
    setReviews(updated.filter(r => r.user === user.name));
  };

  return (
    <div style={{ padding: 40 }}>
      <BackButton />
      <h2>My Reviews</h2>

      {reviews.map(r => (
        <ReviewCard
          key={r.id}
          review={r}
          onDelete={deleteReview}
        />
      ))}
    </div>
  );
}