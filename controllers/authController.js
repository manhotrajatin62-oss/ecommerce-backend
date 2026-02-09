const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");
const { generateToken } = require("../utils/generateToken");
const { authService } = require("../services/authService");

exports.register = async (req, res) => {
  try {
    const user = await authService.register(req.validatedData);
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
    const user = await authService.login(req.validatedData);
    sendResponse(res, STATUS.OK, MSG.USER.LOGGED, {
      token: generateToken(user._id),
      user,
    });
  } catch (err) {
    sendResponse(res, STATUS.BAD_REQUEST, err.message);
  }
};
