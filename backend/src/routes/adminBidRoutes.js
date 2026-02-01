const express = require("express");
const router = express.Router();

const adminBidController = require("../controllers/adminBidController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
    "/live-bids",
    authMiddleware,
    roleMiddleware("ADMIN"),
    adminBidController.getLiveBids
);

module.exports = router;