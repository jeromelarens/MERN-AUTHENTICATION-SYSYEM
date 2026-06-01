const express = require("express");
const authController = require("../controllers/auth.controller");
const validate = require("../middleware/validate.middleware");
const authMiddleware = require("../middleware/auth.middleware");
const { registerValidation, loginValidation } = require("../validations/auth.validation");

const router = express.Router();
router.post("/register", validate(registerValidation), authController.registerUser);
router.post("/login", validate(loginValidation), authController.loginUser);
router.get("/me", authMiddleware, authController.me);

module.exports = router;
