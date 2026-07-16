const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getUsers,
  createUser,
  updateProfile,
} = require("../controllers/userController");

router.get("/", authMiddleware, getUsers);
router.post("/", createUser);
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;