const mongoose = require("mongoose");
const Option = new mongoose.Schema(
  { id: String, text: String },
  { _id: false }
);
const QuestionSchema = new mongoose.Schema({
  stem: { type: String, required: true },
  options: [Option],
  correctOptionId: String,
  tags: [String],
});
module.exports = mongoose.model("Question", QuestionSchema);
