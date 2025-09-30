import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const API_URL = import.meta.env.VITE_API_URL;
// const SOCKET_URL = "http://localhost:4000";
const socket = io(API_URL);

function preventDefaults() {
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("selectstart", (e) => e.preventDefault());
}

export default function Quiz() {
  const { sessionId } = useParams();
  const nav = useNavigate();
  const [session, setSession] = useState(() => {
    const s = localStorage.getItem("exam_session");
    return s ? JSON.parse(s) : null;
  });
  console.log(setSession);
  const [questions, setQuestions] = useState(session?.questions || []);
  console.log(setQuestions);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [remaining, setRemaining] = useState(3600);
  const startAtRef = useRef(
    session?.startAt ? new Date(session.startAt) : new Date()
  );
  console.log(startAtRef);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!session || String(session.sessionId) !== String(sessionId)) {
      // If session not in localStorage, attempt to fetch minimal info (not implemented) — quick fallback:
      alert(
        "Session missing in localStorage — restart from login (quick fix)."
      );
      nav("/");
      return;
    }
    // join socket room
    socket.emit("joinSession", { sessionId, role: "student" });
    preventDefaults();

    // Anti-cheat listeners
    const sendTelemetry = (type, meta = {}) =>
      socket.emit("telemetry", {
        sessionId,
        userId: session.userId,
        type,
        meta,
        createdAt: new Date(),
      });
    const onCopy = (e) => {
      e.preventDefault();
      sendTelemetry("copy", {});
      alert("Copy disabled during exam");
    };
    const onPaste = (e) => {
      e.preventDefault();
      sendTelemetry("paste", {});
      alert("Paste disabled during exam");
    };
    const onVisibility = () =>
      sendTelemetry("visibilitychange", { hidden: document.hidden });
    const onBlur = () => sendTelemetry("blur", {});

    document.addEventListener("copy", onCopy);
    document.addEventListener("paste", onPaste);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);

    return () => {
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
    };
  }, [sessionId, session, nav]);

  // fullscreen enforcement: require fullscreen to run quiz
  const ensureFullscreen = async () => {
    if (!document.fullscreenElement) {
      try {
        await document.documentElement.requestFullscreen();
      } catch (e) {
        console.error(e);
        alert("Please allow fullscreen to continue");
      }
    }
  };

  useEffect(() => {
    ensureFullscreen();
    // start timer tick
    const startAt = new Date(session.startAt);
    const duration = 3600;
    const tick = () => {
      const now = new Date();
      let rem = duration - Math.floor((now - startAt) / 1000);
      if (rem < 0) rem = 0;
      setRemaining(rem);
      if (rem === 0) {
        clearInterval(intervalRef.current);
        handleSubmit();
      }
    };
    tick();
    intervalRef.current = setInterval(tick, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const q = questions[current];

  function selectOption(optionId) {
    const newAnswers = [...answers];
    newAnswers[current] = {
      questionId: q.questionId,
      selectedOptionId: optionId,
      answeredAt: new Date(),
    };
    setAnswers(newAnswers);
    // send heartbeat/answer telemetry
    socket.emit("telemetry", {
      sessionId,
      type: "answer",
      meta: { questionId: q.questionId, selectedOptionId: optionId },
      createdAt: new Date(),
    });
  }

  function goNext() {
    if (!answers[current]) return alert("Select an option before moving next");
    setCurrent(Math.min(current + 1, questions.length - 1));
  }
  function goPrev() {
    setCurrent(Math.max(current - 1, 0));
  }

  async function handleSubmit() {
    // disable further actions
    try {
      const res = await fetch(`${API_URL}/api/sessions/${sessionId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const body = await res.json();
      // store result if needed and go to thanks
      localStorage.removeItem("exam_session");
      nav("/thanks", { state: { result: body } });
    } catch (e) {
      console.error(e);
      alert("submit failed");
    }
  }

  if (!q) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-4">
      <header className="flex justify-between items-center mb-4">
        <div className="font-bold">Institute Logo</div>
        <div className="text-lg font-mono">
          Time left: {new Date(remaining * 1000).toISOString().substr(14, 5)}
        </div>
      </header>

      <main className="bg-white p-4 rounded shadow">
        <div className="mb-4">
          <strong>Q{current + 1}.</strong> {q.stem}
        </div>
        <div>
          {q.options.map((opt) => (
            <div key={opt.id} className="mb-2">
              <label style={{ display: "block", cursor: "pointer" }}>
                <input
                  type="radio"
                  name={`q-${q.questionId}`}
                  checked={answers[current]?.selectedOptionId === opt.id}
                  onChange={() => selectOption(opt.id)}
                />{" "}
                {opt.id}. {opt.text}
              </label>
            </div>
          ))}
        </div>
      </main>

      <footer className="flex justify-between mt-4">
        <div>
          <button onClick={goPrev} className="px-3 py-1 mr-2 border">
            Prev
          </button>
          <button onClick={goNext} className="px-3 py-1 border">
            Next
          </button>
        </div>
        <div>
          <button
            onClick={handleSubmit}
            className="px-3 py-1 bg-green-600 text-white rounded"
          >
            Submit
          </button>
        </div>
      </footer>
    </div>
  );
}
