const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  createProject,
  getAllProjects,
  getProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectsController");

router.post("/", auth, createProject);
router.get("/", auth, getAllProjects);
router.get("/:id", auth, getProject);
router.put("/:id", auth, updateProject);
router.delete("/:id", auth, deleteProject);

module.exports = router;
