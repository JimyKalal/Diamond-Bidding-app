const { User } = require("../../models");
const { hashPassword } = require("../utils/hash");

exports.createUser = async(req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const exists = await User.findOne({ where: { email } });
        if (exists) return res.status(400).json({ message: "User already exists" });

        const hashed = await hashPassword(password);

        const user = await User.create({
            name,
            email,
            password: hashed,
            role,
            isActive: true
        });

        res.status(201).json({ message: "User created", user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllUsers = async(req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ["password"] }
        });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.toggleUserStatus = async(req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.isActive = !user.isActive;
        await user.save();

        res.json({ message: user.isActive ? "Activated" : "Deactivated" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateUser = async(req, res) => {
    try {
        const { id } = req.params;
        const { name, email, role } = req.body;

        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ message: "User not found" });

        // Check if email is being changed and if it already exists
        if (email && email !== user.email) {
            const exists = await User.findOne({ where: { email } });
            if (exists) return res.status(400).json({ message: "Email already exists" });
        }

        if (name) user.name = name;
        if (email) user.email = email;
        if (role) user.role = role;

        await user.save();

        const userResponse = user.toJSON();
        delete userResponse.password;

        res.json({ message: "User updated", user: userResponse });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteUser = async(req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ message: "User not found" });

        await user.destroy();

        res.json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};