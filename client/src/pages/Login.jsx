import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const nav = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  async function start() {
    if (!name || !email) return alert("enter name and email");
    const res = await fetch(`${API_URL}/api/exams/default/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    if (!res.ok) return alert("start failed");
    const data = await res.json();
    // save session on client
    localStorage.setItem("exam_session", JSON.stringify(data));
    localStorage.setItem("role", data.role); // store role
    if (data.role === "admin") {
      nav("/admin");
    } else {
      nav(`/quiz/${data.sessionId}`);
    }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Bioinformatics Quiz — Login</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full name"
        className="w-full p-2 mb-2 border"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full p-2 mb-4 border"
      />
      <button
        onClick={start}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Enter Exam (fullscreen required)
      </button>
    </div>
  );
}
