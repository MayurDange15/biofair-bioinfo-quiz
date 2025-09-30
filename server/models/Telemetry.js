const mongoose = require("mongoose");
const TelemetrySchema = new mongoose.Schema({
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: "Session" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  type: String,
  meta: Object,
  createdAt: { type: Date, default: Date.now },
});
module.exports = mongoose.model("Telemetry", TelemetrySchema);
