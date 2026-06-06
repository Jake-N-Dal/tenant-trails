import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onSearch }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const initials =
    user?.name
      ?.split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <div className="navbar">

      <div className="nav-left">
        <h2 className="logo" onClick={() => nav("/dashboard")}>
          TenantTrails
        </h2>

        <input
          className="search"
          placeholder="Search apartments..."
          onChange={(e) => onSearch?.(e.target.value)}
        />
      </div>

      <div className="nav-right">

        <div
          className="avatar"
          onClick={() => nav("/profile")}
          style={{ cursor: "pointer" }}
        >
          {initials}
        </div>

        <span className="user">{user?.name}</span>

        <span className="link" onClick={logout}>
          Sign out
        </span>

      </div>

    </div>
  );
}