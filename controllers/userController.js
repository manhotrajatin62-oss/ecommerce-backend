const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");
const { userService } = require("../services/userService");

exports.getProfile = async (req, res) => {
  try {
    const user = await userService.getProfile(req.user._id);
    res.json(user);
  } catch (err) {
    sendResponse(res, STATUS.SERVER_ERROR, MSG.USER.PROFILE);
  }
};
