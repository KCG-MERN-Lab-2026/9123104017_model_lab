import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
    } else {
      alert("Logged in!");
    }
  };

  const handleGoogleLogin = () => {
    alert("Google login clicked");
  };

  const handleGithubLogin = () => {
    alert("GitHub login clicked");
  };

  return (
    <div className="container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="or">OR</p>

        <button
          type="button"
          className="google-btn"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>

        <button
          type="button"
          className="github-btn"
          onClick={handleGithubLogin}
        >
          Continue with GitHub
        </button>
      </form>
    </div>
  );
}

export default App;