const express = require("express");
const router = express.Router();

const resultController = require("../controllers/resultController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Admin declares winner
router.post(
    "/declare",
    authMiddleware,
    roleMiddleware("ADMIN"),
    resultController.declareWinner
);

// User views their results
router.get(
    "/my-results",
    authMiddleware,
    resultController.getMyResults
);

module.exports = router;