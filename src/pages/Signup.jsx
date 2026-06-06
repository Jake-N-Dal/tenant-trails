import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function Signup() {
  const { signup } = useAuth();
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (!email.includes("@")) {
      setError("Invalid email");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    const ok = signup(name, email, password);

    if (!ok) {
      setError("User already exists");
      return;
    }

    nav("/dashboard");
  };

  return (
    <div className="auth-container">
      <BackButton to="/" />
      <h2>Signup</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        onChange={e => setPassword(e.target.value)}
      />
      <input
        placeholder="Confirm Password"
        type="password"
        onChange={e => setConfirm(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button className="btn" onClick={handleSignup}>
        Create Account
      </button>
    </div>
  );
}