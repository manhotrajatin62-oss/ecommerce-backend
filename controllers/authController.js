const User = require("../models/UserModel");
const jwt = require("jsonwebtoken");
const { registerSchema, loginSchema } = require("../validation/authValidation");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

exports.register = async (req, res) => {
  try {
    const validated = registerSchema.parse(req.validatedData);
    const userExists = await User.findOne({ email: validated.email });

    if (userExists) {
      return res.status(400).json({ message: "user already exists" });
    }

    const user = await User.create(validated);
    res.status(201).json({ token: generateToken(user._id), user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.validatedData);
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "invalid credentials" });
    }
    res.json({ token: generateToken(user._id), user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
