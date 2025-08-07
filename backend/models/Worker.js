const mongoose = require("mongoose");

const WorkerSchema = new mongoose.Schema({
  name: String,
  skill: String,
  location: String,
  dailyRate: Number,
  isHired: { type: Boolean, default: false }
});

module.exports = mongoose.model("Worker", WorkerSchema);
