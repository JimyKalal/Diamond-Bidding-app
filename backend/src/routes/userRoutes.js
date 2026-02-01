const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
    "/create-user",
    authMiddleware,
    roleMiddleware("ADMIN"),
    userController.createUser
);


router.get(
    "/users",
    authMiddleware,
    roleMiddleware("ADMIN"),
    userController.getAllUsers
);

router.patch(
    "/toggle-status/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    userController.toggleUserStatus
);

router.put(
    "/users/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    userController.updateUser
);

router.delete(
    "/users/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    userController.deleteUser
);

module.exports = router;