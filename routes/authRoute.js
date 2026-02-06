const express = require("express");
const router = express.Router();
const {register, login} = require("../controllers/authController");
const validate = require("../middleware/validateMiddleware");
const { registerSchema, loginSchema } = require("../validation/authValidation");
const protect = require("../middleware/authMiddleware");
const { getProfile } = require("../controllers/userController");

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/me", protect, getProfile);

module.exports = router