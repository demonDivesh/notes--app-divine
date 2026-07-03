"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginRequest } from "./api";
import ThemeToggle from "../components/ThemeToggle";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem("loggedIn") === "true") {
      router.push("/dashboard");
    }
  }, [router]);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    try {
      const data = await loginRequest(username, password);
      if (data.success) {
        localStorage.setItem("loggedIn", "true");
        router.push("/dashboard");
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      setError("Could not connect to server");
    }
  }

  return (
    <div className="login-page">
      <div className="theme-toggle-wrap">
        <ThemeToggle />
      </div>
      <form onSubmit={handleLogin} className="login-form">
        <h1>Notes App Login</h1>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="primary-btn">
          Login
        </button>
      </form>
    </div>
  );
}
