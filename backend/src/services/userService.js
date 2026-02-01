const { User } = require("../../models");
const { hashPassword } = require("../utils/hash");

exports.createUser = async({ name, email, password, role }) => {
    const exists = await User.findOne({ where: { email } });
    if (exists) throw new Error("User already exists");

    const hashed = await hashPassword(password);

    return await User.create({
        name,
        email,
        password: hashed,
        role,
        isActive: true
    });
};