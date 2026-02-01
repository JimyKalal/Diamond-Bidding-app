const { User } = require("../../models")
const { hashPassword, comparePassword } = require("../utils/hash");
const { generateToken } = require("../utils/jwt");

exports.register = async(req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const exists = await User.findOne({ where: { email } });
        if (exists) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await hashPassword(password);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            isActive: true
        });

        res.status(201).json({ message: "User created", user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.login = async(req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(404).json({ message: "User not found" });

        if (!user.isActive)
            return res.status(403).json({ message: "User deactivated" });

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid password" });

        const token = generateToken({
            id: user.id,
            role: user.role
        });

        res.json({ token, role: user.role, name: user.name });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};