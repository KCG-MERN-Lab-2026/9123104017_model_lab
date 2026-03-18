import React, { useState } from "react";
import "./LoginForm.css";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captchaQuestion, setCaptchaQuestion] = useState(generateCaptcha());
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [error, setError] = useState("");

  function generateCaptcha() {
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    return { question: `${num1} + ${num2}`, answer: num1 + num2 };
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const validUsername = "admin";
    const validPassword = "password123";

    if (username !== validUsername || password !== validPassword) {
      setError("Invalid username or password.");
      return;
    }

    if (parseInt(captchaAnswer, 10) !== captchaQuestion.answer) {
      setError("Invalid CAPTCHA answer.");
      return;
    }

    setError("");
    alert("Login successful!");
  };

  const refreshCaptcha = () => {
    setCaptchaQuestion(generateCaptcha());
    setCaptchaAnswer("");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Username:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>CAPTCHA: {captchaQuestion.question} = ?</label>
        <input
          type="text"
          value={captchaAnswer}
          onChange={(e) => setCaptchaAnswer(e.target.value)}
          required
        />
        <button type="button" onClick={refreshCaptcha}>
          Refresh CAPTCHA
        </button>

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;
