const User = require("../models/UserModel");
const jwt = require("jsonwebtoken");
const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

exports.register = async (req, res) => {
  try {
    const validated = req.validatedData;
    const userExists = await User.findOne({ email: validated.email });

    if (userExists) {
      return sendResponse(res, STATUS.BAD_REQUEST, MSG.USER.EXISTS);
    }

    const user = await User.create(validated);
    sendResponse(res, STATUS.CREATED, MSG.USER.CREATED, {
      token: generateToken(user._id),
      user,
    });
  } catch (err) {
    sendResponse(res, STATUS.BAD_REQUEST, err.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.validatedData;
    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return sendResponse(res, STATUS.UNAUTHORIZED, MSG.INVALID_CREDENTIALS);
    }
    sendResponse(res, STATUS.OK, MSG.USER.LOGGED, {
      token: generateToken(user._id),
      user,
    });
  } catch (err) {
    sendResponse(res, STATUS.BAD_REQUEST, err.message);
  }
};
