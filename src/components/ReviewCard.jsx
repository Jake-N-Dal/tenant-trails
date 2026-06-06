import StarRating from "./StarRating";

export default function ReviewCard({ review, onDelete }) {
  return (
    <div style={{ borderBottom: "1px solid #ddd", padding: 10 }}>
      <b>{review.user}</b>
      <StarRating rating={review.rating} />
      <p>{review.comment}</p>

      {onDelete && (
        <button onClick={() => onDelete(review.id)}>
          Delete
        </button>
      )}
    </div>
  );
}