const mongoose = require("mongoose");

const artifactSchema = new mongoose.Schema({
  title: String,
  description: String,
  projectId: String
});

module.exports = mongoose.model("Artifact", artifactSchema);