const { Bid, BidHistory } = require("../../models");

exports.placeBid = async({ bidId, userId, bidAmount }) => {
    const bid = await Bid.findByPk(bidId);
    if (!bid) throw new Error("Bid not found");

    const now = new Date();

    if (now < bid.startTime) throw new Error("Bid not started yet");
    if (now > bid.endTime) throw new Error("Bid has ended");

    const oldAmount = bid.bidAmount;

    bid.bidAmount = bidAmount;
    bid.userId = userId;
    await bid.save();

    await BidHistory.create({
        bidId,
        oldAmount,
        newAmount: bidAmount
    });

    return bid;
};