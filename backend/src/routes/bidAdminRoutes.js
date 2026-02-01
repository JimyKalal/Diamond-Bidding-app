const express = require("express");
const router = express.Router();

const bidController = require("../controllers/bidController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Create Bid
router.post(
    "/create-bid",
    authMiddleware,
    roleMiddleware("ADMIN"),
    bidController.createBid
);

// Get All Bids
router.get(
    "/all-bids",
    authMiddleware,
    roleMiddleware("ADMIN"),
    bidController.getAllBids
);

// Get Live Bids
router.get(
    "/live-bids",
    authMiddleware,
    roleMiddleware("ADMIN"),
    bidController.getLiveBids
);

// Update Bid
router.put(
    "/bids/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    bidController.updateBid
);

// Delete Bid
router.delete(
    "/bids/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    bidController.deleteBid
);

module.exports = router;