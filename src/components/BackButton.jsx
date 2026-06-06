import { useNavigate } from "react-router-dom";

export default function BackButton({ to = "/" }) {
  const nav = useNavigate();

  return (
    <div style={{ padding: 15 }}>
      <span
        onClick={() => nav(to)}
        style={{
          cursor: "pointer",
          color: "#4da6ff",
          fontWeight: 600
        }}
      >
        ← Back
      </span>
    </div>
  );
}