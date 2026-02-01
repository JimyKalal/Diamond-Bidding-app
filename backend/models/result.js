'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Result extends Model {
        static associate(models) {
            Result.belongsTo(models.Bid, { foreignKey: "bidId" });
        }
    }

    Result.init({
        bidId: DataTypes.INTEGER,
        winnerUserId: DataTypes.INTEGER,
        winningAmount: DataTypes.FLOAT,
        declaredAt: DataTypes.DATE
    }, {
        sequelize,
        modelName: 'Result',
    });

    return Result;
};