"use client";

import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    // fake login (we upgrade later)
    if (email && password) {
      window.location.href = "/builder";
    }
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-6">

      <div className="w-full max-w-md p-8 rounded-2xl border border-white/10 bg-white/5">

        <h1 className="text-3xl font-bold mb-2">Login</h1>
        <p className="text-white/60 mb-6">
          Access VibeCoder Builder
        </p>

        <input
          className="w-full p-3 mb-4 rounded bg-white/5 border border-white/10"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-3 mb-6 rounded bg-white/5 border border-white/10"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded bg-white text-black font-semibold"
        >
          Login
        </button>

      </div>

    </main>
  );
}