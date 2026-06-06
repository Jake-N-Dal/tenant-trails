import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();

  return (
    <div className="landing">
      <div className="landing-box">
        <h1 className="logo">TenantTrails</h1>

        <p className="subtitle">
          Find real apartment reviews before you rent.
        </p>

        <div className="btn-group">
          <button className="btn" onClick={() => nav("/login")}>
            Login
          </button>

          <button className="btn outline" onClick={() => nav("/signup")}>
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}