import React, { useState } from "react";
import { login as loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ username, password });
      // server should return token
      const token = res.data.token || res.data?.token;
      const returnedUsername = res.data.username || username;

      if (!token) {
        throw new Error("No token returned from server");
      }

      // Save token and basic info
      localStorage.setItem("token", token);
      localStorage.setItem("username", returnedUsername);

      setSuccess("Login successful!");
      setError("");
      setUsername("");
      setPassword("");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed");
      setSuccess("");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
        {success && <p style={styles.success}>{success}</p>}
        {error && <p style={styles.error}>{error}</p>}
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "420px",
    margin: "60px auto",
    padding: "24px",
    borderRadius: "10px",
    textAlign: "center",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginTop: "12px",
  },
  input: {
    padding: "12px",
    fontSize: "15px",
    borderRadius: "6px",
    border: "1px solid #e6e6e6",
  },
  button: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "12px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "6px",
  },
  success: {
    color: "green",
    marginTop: "10px",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
};

export default Login;