const { Bid, User, Diamond } = require("../../models");

exports.getLiveBids = async(req, res) => {
    try {
        const bids = await Bid.findAll({
            include: [User, Diamond],
            order: [
                ["bidAmount", "DESC"]
            ]
        });

        res.json(bids);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};