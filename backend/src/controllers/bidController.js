const { Bid, BidHistory, Diamond, User } = require("../../models");
const { Op } = require("sequelize");
const { getBidStatus } = require("../utils/time");

// ADMIN creates bid
exports.createBid = async(req, res) => {
    try {
        const { diamondId, baseBidPrice, startTime, endTime } = req.body;

        const bid = await Bid.create({
            diamondId,
            bidAmount: baseBidPrice,
            startTime,
            endTime,
            status: "Draft"
        });

        res.status(201).json({ message: "Bid created", bid });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// USER sees ACTIVE bids
exports.getActiveBids = async(req, res) => {
    try {
        const now = new Date();

        const bids = await Bid.findAll({
            where: {
                startTime: {
                    [Op.lte]: now
                },
                endTime: {
                    [Op.gte]: now
                }
            },
            include: [Diamond, User],
            order: [
                ["bidAmount", "DESC"]
            ],
        });

        res.json(bids);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// USER places or edits bid
exports.placeBid = async(req, res) => {
    try {
        const { bidId, bidAmount } = req.body;
        const userId = req.user.id;

        const bid = await Bid.findByPk(bidId);
        if (!bid) return res.status(404).json({ message: "Bid not found" });

        const now = new Date();

        if (now < bid.startTime)
            return res.status(400).json({ message: "Bid not started yet" });

        if (now > bid.endTime)
            return res.status(400).json({ message: "Bid closed" });

        if (bidAmount < bid.bidAmount)
            return res.status(400).json({ message: "Bid must be higher than current" });

        const oldAmount = bid.bidAmount;

        bid.bidAmount = bidAmount;
        bid.userId = userId;
        await bid.save();

        await BidHistory.create({
            bidId,
            oldAmount,
            newAmount: bidAmount
        });

        res.json({ message: "Bid placed/updated", bid });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ADMIN sees all bids with LIVE status
exports.getAllBids = async(req, res) => {
    try {
        const bids = await Bid.findAll({
            include: [User, Diamond]
        });

        const updated = bids.map(bid => ({
            ...bid.toJSON(),
            status: getBidStatus(bid.startTime, bid.endTime)
        }));

        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ADMIN updates bid (only if not started)
exports.updateBid = async(req, res) => {
    try {
        const { id } = req.params;
        const { diamondId, baseBidPrice, startTime, endTime } = req.body;

        const bid = await Bid.findByPk(id);
        if (!bid) return res.status(404).json({ message: "Bid not found" });

        const now = new Date();
        const bidStartTime = new Date(bid.startTime);

        // Business rule: Cannot edit bid after start time
        if (now >= bidStartTime) {
            return res.status(400).json({
                message: "Cannot edit bid after it has started"
            });
        }

        if (diamondId) bid.diamondId = diamondId;
        if (baseBidPrice !== undefined) bid.bidAmount = baseBidPrice;
        if (startTime) bid.startTime = startTime;
        if (endTime) bid.endTime = endTime;

        await bid.save();

        res.json({ message: "Bid updated", bid });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ADMIN deletes bid (only if not started)
exports.deleteBid = async(req, res) => {
    try {
        const { id } = req.params;

        const bid = await Bid.findByPk(id);
        if (!bid) return res.status(404).json({ message: "Bid not found" });

        const now = new Date();
        const bidStartTime = new Date(bid.startTime);

        // Business rule: Cannot delete bid after start time
        if (now >= bidStartTime) {
            return res.status(400).json({
                message: "Cannot delete bid after it has started"
            });
        }

        // Delete associated bid history first
        await BidHistory.destroy({ where: { bidId: id } });

        // Delete the bid
        await bid.destroy();

        res.json({ message: "Bid deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


exports.getLiveBids = async(req, res) => {
    try {
        const now = new Date();

        const bids = await Bid.findAll({
            where: {
                startTime: {
                    [require("sequelize").Op.lte]: now
                },
                endTime: {
                    [require("sequelize").Op.gte]: now
                },
            },
            include: [User, Diamond],
            order: [
                ["bidAmount", "DESC"]
            ],
        });

        res.json(bids);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};