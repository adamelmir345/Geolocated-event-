const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const validate = require("../middlewares/validate");
const auth = require("../middlewares/authMiddleware");

router.post("/register", validate.validateRegister, userController.register);
router.post("/login", validate.validateLogin, userController.login);
router.post("/logout", auth, userController.logout);
router.get("/me", auth, userController.getProfile);

module.exports = router;