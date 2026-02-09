const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");
const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");

const protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return sendResponse(res, STATUS.UNAUTHORIZED, MSG.UNAUTHORIZED) 
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (err) {
    sendResponse(res, STATUS.UNAUTHORIZED, MSG.INVALID_TOKEN) 
  }
};

module.exports = protect;
