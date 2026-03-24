const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/projectController");

router.post("/", auth, controller.createProject);
router.get("/", auth, controller.getProjects);
router.delete("/:id", auth, controller.deleteProject);

module.exports = router;