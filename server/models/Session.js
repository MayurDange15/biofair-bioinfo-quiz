const mongoose = require("mongoose");
const SessionSchema = new mongoose.Schema(
  {
    examId: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    startAt: Date,
    status: {
      type: String,
      enum: ["ready", "running", "submitted", "suspended"],
      default: "running",
    },
    questionOrder: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
    currentIndex: { type: Number, default: 0 },
    lastHeartbeat: Date,
  },
  { timestamps: true }
);
module.exports = mongoose.model("Session", SessionSchema);
