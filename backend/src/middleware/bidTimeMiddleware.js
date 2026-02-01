const { Bid } = require("../../models");

const bidTimeMiddleware = async(req, res, next) => {
    const { bidId } = req.body;

    const bid = await Bid.findByPk(bidId);
    if (!bid) return res.status(404).json({ message: "Bid not found" });

    const now = new Date();

    if (now < bid.startTime) {
        return res.status(400).json({ message: "Bid not started yet" });
    }

    if (now > bid.endTime) {
        return res.status(400).json({ message: "Bid has ended" });
    }

    next();
};

module.exports = bidTimeMiddleware;