const Artifact = require("../models/Artifact");

exports.createArtifact = async (req, res) => {
  const artifact = await Artifact.create(req.body);
  res.json(artifact);
};

exports.getArtifacts = async (req, res) => {
  const data = await Artifact.find({ projectId: req.params.projectId });
  res.json(data);
};