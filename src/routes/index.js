const express = require("express");
const router = express.Router();

const { getHome } = require("../controllers/homeController");

router.get("/", getHome);

const skillRoutes = require("./skillRoutes");

router.use("/skills", skillRoutes);
module.exports = router;