import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser"))
  );

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const found = users.find(
      u => u.email === email && u.password === password
    );

    if (!found) return false;

    setUser(found);
    localStorage.setItem("currentUser", JSON.stringify(found));
    return true;
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const exists = users.some(u => u.email === email);
    if (exists) return false;

    const newUser = { name, email, password };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    setUser(newUser);
    return true;
  };

const logout = () => {
  setUser(null);
  localStorage.removeItem("currentUser");
  window.location.href = "/";
};

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);