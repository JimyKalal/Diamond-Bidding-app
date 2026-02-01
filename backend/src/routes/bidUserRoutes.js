const express = require("express");
const router = express.Router();

const bidController = require("../controllers/bidController");
const authMiddleware = require("../middleware/authMiddleware");
const userActiveMiddleware = require("../middleware/userActiveMiddleware");

router.get(
    "/active",
    authMiddleware,
    bidController.getActiveBids
);

router.post(
    "/place",
    authMiddleware,
    userActiveMiddleware,
    bidController.placeBid
);

module.exports = router;