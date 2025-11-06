import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    onLogin(email);
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login (no password)</h2>
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}
