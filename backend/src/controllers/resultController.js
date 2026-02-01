const { Bid, Result, User, Diamond } = require("../../models");

// ADMIN declares winner
exports.declareWinner = async(req, res) => {
    try {
        const { bidId } = req.body;

        if (!bidId) {
            return res.status(400).json({ message: "Bid ID is required" });
        }

        const bid = await Bid.findByPk(bidId);

        if (!bid) {
            return res.status(404).json({ message: "Bid not found" });
        }

        // Ensure bid ended
        const now = new Date();
        if (now < new Date(bid.endTime)) {
            return res.status(400).json({ message: "Bid is still active" });
        }

        // Prevent duplicate result
        const existing = await Result.findOne({ where: { bidId } });
        if (existing) {
            return res.status(400).json({ message: "Winner already declared" });
        }

        // Ensure valid bid placed
        if (!bid.userId || bid.bidAmount <= 0) {
            return res.status(400).json({ message: "No valid bids placed" });
        }

        // Save winner
        const result = await Result.create({
            bidId,
            winnerUserId: bid.userId,
            winningAmount: bid.bidAmount,
            declaredAt: new Date(),
        });

        return res.json({ message: "Winner declared successfully", result });

    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// USER & ADMIN get results
exports.getMyResults = async(req, res) => {
    try {
        const role = req.user.role;
        const userId = req.user.id;

        const whereClause = {};
        // If USER, return only their wins; ADMIN gets all declared results
        if (role === "USER") {
            whereClause.winnerUserId = userId;
        }

        const results = await Result.findAll({
            where: whereClause,
            include: [{
                model: Bid,
                include: [
                    { model: User, attributes: ["id", "name", "email"] },
                    { model: Diamond, attributes: ["id", "name", "basePrice"] }
                ]
            }],
            order: [
                ["declaredAt", "DESC"]
            ],
        });

        res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};