const { Bid, Result } = require("../../models");

exports.declareWinner = async(bidId) => {
    const bid = await Bid.findByPk(bidId);
    if (!bid) throw new Error("Bid not found");

    const now = new Date();
    if (now < bid.endTime) throw new Error("Bid still active");

    const highest = await Bid.findOne({
        where: { id: bidId },
        order: [
            ["bidAmount", "DESC"]
        ]
    });

    if (!highest) throw new Error("No bids placed");

    const result = await Result.create({
        bidId,
        winnerUserId: highest.userId,
        winningAmount: highest.bidAmount,
        declaredAt: new Date()
    });

    return result;
};