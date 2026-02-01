'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Diamond extends Model {
        static associate(models) {
            Diamond.hasMany(models.Bid, { foreignKey: "diamondId" });
        }
    }

    Diamond.init({
        name: DataTypes.STRING,
        basePrice: DataTypes.FLOAT
    }, {
        sequelize,
        modelName: 'Diamond',
    });

    return Diamond;
};