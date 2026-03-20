

import React, { useState } from "react";
import "./App.css";

function App() {
  const [isSignup, setIsSignup] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); 

  const API = "http://localhost:4000";

  const handleSubmit = async () => {
    if (!username || !password) {
      setMessageType("error");
      setMessage("Enter both username and password");
      return;
    }

    const endpoint = isSignup ? "/adduser" : "/login";

    try {
      const res = await fetch(`${API}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessageType("success");
        setMessage(data.message);
        setUsername("");
        setPassword("");
      } else {
        setMessageType("error");
        setMessage(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setMessageType("error");
      setMessage("Server error, try again later");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>{isSignup ? "Create Account" : "Login"}</h2>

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

        <button onClick={handleSubmit}>
          {isSignup ? "Sign Up" : "Login"}
        </button>

        {/* Inline message */}
        {message && (
          <p className={`message ${messageType}`}>
            {message}
          </p>
        )}

        <p className="toggle-text">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <span onClick={() => { setIsSignup(!isSignup); setMessage(""); }}>
            {isSignup ? "Login" : "Sign Up"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;
