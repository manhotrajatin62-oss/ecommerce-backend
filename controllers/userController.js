const User = require("../models/UserModel");
const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return sendResponse(res, STATUS.NOT_FOUND, MSG.USER.NOT_FOUND) 
    }

    res.json(user);

  } catch (err) {
     sendResponse(res, STATUS.SERVER_ERROR, MSG.USER.PROFILE)
  }
};
