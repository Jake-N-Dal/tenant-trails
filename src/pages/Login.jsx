import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const ok = login(email, password);

    if (!ok) {
      setError("Invalid credentials");
      return;
    }

    nav("/dashboard");
  };

  return (
    <div className="auth-container">
     <BackButton to="/" />
      <h2>Login</h2>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        onChange={e => setPassword(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button className="btn" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}