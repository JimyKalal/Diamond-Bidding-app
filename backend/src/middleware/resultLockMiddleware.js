const { Result } = require("../../models");

const resultLockMiddleware = async(req, res, next) => {
    const { bidId } = req.body;

    const exists = await Result.findOne({ where: { bidId } });

    if (exists) {
        return res.status(400).json({
            message: "Result already declared"
        });
    }

    next();
};

module.exports = resultLockMiddleware;