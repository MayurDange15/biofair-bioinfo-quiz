import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const API_URL = import.meta.env.VITE_API_URL;
const socket = io(API_URL);

export default function Admin() {
  const [telemetry, setTelemetry] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  const nav = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      alert("Access denied. Admins only.");
      nav("/");
    }
  }, [nav]);

  useEffect(() => {
    // join admin room
    socket.emit("joinSession", { role: "admin" });

    socket.on("telemetry", (event) => {
      setTelemetry((prev) => [event, ...prev].slice(0, 50)); // keep last 50
    });

    return () => {
      socket.off("telemetry");
    };
  }, []);

  async function fetchSubmissions() {
    const res = await fetch(`${API_URL}/api/admin/submissions`);
    const data = await res.json();
    setSubmissions(data);
  }

  async function suspendSession(sessionId) {
    const res = await fetch(
      `${API_URL}/api/admin/sessions/${sessionId}/suspend`,
      {
        method: "POST",
      }
    );
    if (res.ok) {
      alert(`Suspended session ${sessionId}`);
      fetchSubmissions();
    }
  }

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* Submissions leaderboard */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Submissions</h2>
        <button
          onClick={fetchSubmissions}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Refresh
        </button>
        <table className="mt-4 w-full border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Score</th>
              <th className="p-2 border">Time Taken</th>
              <th className="p-2 border">Session</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((s) => (
              <tr key={s._id}>
                <td className="p-2 border">{s.userId?.name}</td>
                <td className="p-2 border">{s.userId?.email}</td>
                <td className="p-2 border">{s.correctCount}</td>
                <td className="p-2 border">{s.timeTakenSeconds}s</td>
                <td className="p-2 border">{s.sessionId}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => suspendSession(s.sessionId)}
                    className="px-2 py-1 bg-red-600 text-white rounded"
                  >
                    Suspend
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Telemetry stream */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Live Telemetry</h2>
        <div className="bg-black text-green-400 font-mono p-2 h-64 overflow-y-scroll rounded">
          {telemetry.map((t, i) => (
            <div key={i}>
              [{new Date(t.createdAt).toLocaleTimeString()}] {t.type} —{" "}
              {JSON.stringify(t.meta)}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
