'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
            User.hasMany(models.Bid, { foreignKey: "userId" });
        }
    }

    User.init({
        name: DataTypes.STRING,
        email: DataTypes.STRING,
        password: DataTypes.STRING,
        role: DataTypes.STRING,
        isActive: DataTypes.BOOLEAN
    }, {
        sequelize,
        modelName: 'User',
    });

    return User;
};