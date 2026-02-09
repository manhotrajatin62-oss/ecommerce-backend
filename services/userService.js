const MSG = require("../constants/messages");
const User = require("../models/UserModel");

const getProfile = async (id) => {
  const user = await User.findById(id).select("-password");

  if (!user) {
    throw new Error(MSG.USER.NOT_FOUND);
  }

  return user;
};

exports.userService = {
  getProfile,
};
