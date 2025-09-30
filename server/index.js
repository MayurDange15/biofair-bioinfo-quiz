require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const bodyParser = require("body-parser");

const User = require("./models/User");
const Question = require("./models/Question");
const Session = require("./models/Session");
const Submission = require("./models/Submission");
const Telemetry = require("./models/Telemetry");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(helmet());
app.use(cors());
app.use(bodyParser.json());

// connect
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/quiz", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Mongo connected"))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

// helper
function shuffle(a) {
  let m = a.length;
  while (m) {
    const i = Math.floor(Math.random() * m--);
    [a[m], a[i]] = [a[i], a[m]];
  }
  return a;
}

// Socket.IO: simple telemetry channel
io.on("connection", (socket) => {
  socket.on("joinSession", ({ sessionId, role }) => {
    if (sessionId) socket.join(String(sessionId));
    if (role === "admin") socket.join("admins");
  });

  socket.on("telemetry", async (payload) => {
    try {
      // persist minimal telemetry
      const doc = await Telemetry.create(payload);
      // forward to admin viewers
      io.to("admins").emit("telemetry", doc);
    } catch (e) {
      console.error("telemetry save failed", e);
    }
  });
});

// Start exam: creates user (if needed), session, returns questions (no correctOptionId)
app.post("/api/exams/:examId/start", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!email || !name)
      return res.status(400).json({ error: "name+email required" });

    let user = await User.findOne({ email });
    if (!user) user = await User.create({ name, email });

    // Check if this email matches ADMIN_EMAIL
    if (email === process.env.ADMIN_EMAIL) {
      user.role = "admin";
      await user.save();
    }

    // load all question ids, shuffle and pick first 50
    const allQ = await Question.find({}, { _id: 1 }).lean();
    if (allQ.length < 50)
      return res.status(400).json({ error: "not enough questions (seed 50)" });
    const qids = shuffle(allQ.map((x) => x._id)).slice(0, 50);

    const session = await Session.create({
      examId: req.params.examId || "default",
      userId: user._id,
      startAt: new Date(),
      status: "running",
      questionOrder: qids,
      currentIndex: 0,
      lastHeartbeat: new Date(),
    });

    // fetch question data (without correctOptionId)
    const qdocs = await Question.find({ _id: { $in: qids } }).lean();
    const qMap = Object.fromEntries(qdocs.map((q) => [String(q._id), q]));
    const questions = qids.map((id, idx) => {
      const q = qMap[String(id)];
      return {
        index: idx,
        questionId: q._id,
        stem: q.stem,
        options: q.options,
      };
    });

    res.json({
      sessionId: session._id,
      startAt: session.startAt,
      durationSeconds: 3600,
      role: user.role,
      questions,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "server error" });
  }
});

// Submit endpoint: server-side scoring + persist submission
app.post("/api/sessions/:sessionId/submit", async (req, res) => {
  try {
    const { answers } = req.body; // [{ questionId, selectedOptionId, answeredAt }]
    const session = await Session.findById(req.params.sessionId);
    if (!session) return res.status(404).json({ error: "session not found" });
    if (session.status === "suspended")
      return res.status(403).json({ error: "session suspended" });

    const now = new Date();
    const durationSeconds = 3600;
    let timeTakenSeconds = Math.floor((now - session.startAt) / 1000);
    if (timeTakenSeconds < 0) timeTakenSeconds = 0;
    if (timeTakenSeconds > durationSeconds) timeTakenSeconds = durationSeconds;

    const qdocs = await Question.find({
      _id: { $in: session.questionOrder },
    }).lean();
    const qMap = Object.fromEntries(qdocs.map((q) => [String(q._id), q]));

    let correct = 0;
    for (const a of answers || []) {
      const q = qMap[String(a.questionId)];
      if (q && q.correctOptionId === a.selectedOptionId) correct++;
    }

    const submission = await Submission.create({
      sessionId: session._id,
      userId: session.userId,
      answers: answers || [],
      score: correct,
      correctCount: correct,
      timeTakenSeconds,
      submittedAt: now,
    });

    session.status = "submitted";
    await session.save();

    res.json({
      correctCount: correct,
      score: correct,
      timeTakenSeconds,
      submissionId: submission._id,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "server error" });
  }
});

// Admin: suspend session
app.post("/api/admin/sessions/:sessionId/suspend", async (req, res) => {
  const s = await Session.findById(req.params.sessionId);
  if (!s) return res.status(404).json({ error: "not found" });
  s.status = "suspended";
  await s.save();
  io.to(String(s._id)).emit("suspended", { sessionId: s._id });
  res.json({ status: "suspended" });
});

// basic read endpoints for demo
app.get("/api/admin/submissions", async (req, res) => {
  const subs = await Submission.find()
    .populate("userId", "name email")
    .sort({ correctCount: -1, timeTakenSeconds: 1 })
    .limit(200);
  res.json(subs);
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server listening ${PORT}`));
