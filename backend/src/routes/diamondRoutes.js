const express = require("express");
const router = express.Router();

const diamondController = require("../controllers/diamondController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
    "/create-diamond",
    authMiddleware,
    roleMiddleware("ADMIN"),
    diamondController.createDiamond
);

router.get(
    "/diamonds",
    authMiddleware,
    diamondController.getAllDiamonds
);

router.put(
    "/diamonds/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    diamondController.updateDiamond
);

router.delete(
    "/diamonds/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    diamondController.deleteDiamond
);

module.exports = router;