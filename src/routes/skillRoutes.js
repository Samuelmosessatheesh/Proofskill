const express = require("express");
const router = express.Router();

const skillController = require("../controllers/skillController");
const authMiddleware = require("../middleware/authMiddleware");

// Create a skill
router.post("/", authMiddleware, skillController.createSkill);

// Get all skills of the logged-in user
router.get("/", authMiddleware, skillController.getAllSkills);

// Get a specific skill
router.get("/:id", authMiddleware, skillController.getSkillById);

// Update a skill
router.put("/:id", authMiddleware, skillController.updateSkill);

// Delete a skill
router.delete("/:id", authMiddleware, skillController.deleteSkill);

module.exports = router;