'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Bid extends Model {
        static associate(models) {
            Bid.belongsTo(models.User, { foreignKey: "userId" });
            Bid.belongsTo(models.Diamond, { foreignKey: "diamondId" });
            Bid.hasMany(models.BidHistory, { foreignKey: "bidId" });
            Bid.hasOne(models.Result, { foreignKey: "bidId" });
        }
    }

    Bid.init({
        userId: DataTypes.INTEGER,
        diamondId: DataTypes.INTEGER,
        bidAmount: DataTypes.FLOAT,
        startTime: DataTypes.DATE,
        endTime: DataTypes.DATE,
        status: DataTypes.STRING
    }, {
        sequelize,
        modelName: 'Bid',
    });

    return Bid;
};