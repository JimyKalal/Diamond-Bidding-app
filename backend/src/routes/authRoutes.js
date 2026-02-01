const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
console.log("Auth Routes Loaded");

// Login route
router.post("/login", authController.login);

module.exports = router;