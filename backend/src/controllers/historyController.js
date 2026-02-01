const { BidHistory, Bid } = require("../../models");

exports.getBidHistory = async(req, res) => {
    try {
        const bidId = req.params.bidId;

        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const userId = req.user.id;
        const role = req.user.role;

        if (!bidId) {
            return res.status(400).json({ message: "Bid ID is required" });
        }

        const bid = await Bid.findByPk(bidId);

        if (!bid) {
            return res.status(404).json({ message: "Bid not found" });
        }

        // If USER, allow only their own bid history
        if (role === "USER" && bid.userId !== userId) {
            return res.status(403).json({ message: "Access denied" });
        }

        const history = await BidHistory.findAll({
            where: { bidId },
            order: [
                ["createdAt", "DESC"]
            ]
        });

        return res.json(history);

    } catch (err) {
        console.error("History Error:", err);
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};