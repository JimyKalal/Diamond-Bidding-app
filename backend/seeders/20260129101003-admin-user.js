'use strict';

const bcrypt = require("bcryptjs");

module.exports = {
    async up(queryInterface) {
        const hashedPassword = await bcrypt.hash("1512", 10);

        await queryInterface.bulkInsert("Users", [{
            name: "Admin",
            email: "admin1512@gmail.com",
            password: hashedPassword,
            role: "ADMIN",
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date()
        }]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("Users", {
            email: "admin1512@gmail.com"
        });
    }
};