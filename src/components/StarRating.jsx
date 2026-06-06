export default function StarRating({ rating, setRating }) {
  return (
    <div style={{ fontSize: 24 }}>
      {[1,2,3,4,5].map(i => (
        <span
          key={i}
          onClick={() => setRating?.(i)}
          style={{
            cursor: "pointer",
            color: i <= rating ? "#4da6ff" : "#ccc"
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}