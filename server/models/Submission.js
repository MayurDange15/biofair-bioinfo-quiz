const mongoose = require("mongoose");
const SubmissionSchema = new mongoose.Schema(
  {
    sessionId: { type: mongoose.Schema.Types.ObjectId, ref: "Session" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    answers: [
      {
        questionId: mongoose.Schema.Types.ObjectId,
        selectedOptionId: String,
        answeredAt: Date,
      },
    ],
    score: Number,
    correctCount: Number,
    timeTakenSeconds: Number,
    submittedAt: Date,
  },
  { timestamps: true }
);
module.exports = mongoose.model("Submission", SubmissionSchema);
