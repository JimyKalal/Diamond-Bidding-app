module.exports = {
    authMiddleware: require("./authMiddleware"),
    roleMiddleware: require("./roleMiddleware"),
    errorMiddleware: require("./errorMiddleware"),
    validateRequest: require("./validateRequest"),
    bidTimeMiddleware: require("./bidTimeMiddleware"),
    userActiveMiddleware: require("./userActiveMiddleware"),
    adminLockMiddleware: require("./adminLockMiddleware"),
    resultLockMiddleware: require("./resultLockMiddleware"),
    requestLogger: require("./requestLogger")
};