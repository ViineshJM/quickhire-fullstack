const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
  title: String,
  description: String,
  skillRequired: String,
  location: String,
  status: { type: String, default: "open" }
});

module.exports = mongoose.model("Job", JobSchema);
