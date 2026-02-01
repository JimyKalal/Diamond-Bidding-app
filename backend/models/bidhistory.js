'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class BidHistory extends Model {
        static associate(models) {
            BidHistory.belongsTo(models.Bid, { foreignKey: "bidId" });
        }
    }

    BidHistory.init({
        bidId: DataTypes.INTEGER,
        oldAmount: DataTypes.FLOAT,
        newAmount: DataTypes.FLOAT
    }, {
        sequelize,
        modelName: 'BidHistory',
    });

    return BidHistory;
};