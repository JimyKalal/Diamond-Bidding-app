const express = require("express");
const router = express.Router();

router.use("/auth", require("./authRoutes"));
router.use("/admin", require("./userRoutes"));
router.use("/admin", require("./diamondRoutes"));
router.use("/admin", require("./bidAdminRoutes"));

router.use("/admin", require("./adminBidRoutes"));

router.use("/bids", require("./bidUserRoutes"));
router.use("/history", require("./historyRoutes"));
router.use("/results", require("./resultRoutes"));

module.exports = router;