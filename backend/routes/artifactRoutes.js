const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/artifactController");

router.post("/", auth, controller.createArtifact);
router.get("/:projectId", auth, controller.getArtifacts);

module.exports = router;