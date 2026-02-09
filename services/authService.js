const MSG = require("../constants/messages");
const User = require("../models/UserModel");

const register = async (validated) => {
  const userExists = await User.findOne({ email: validated.email });

  if (userExists) {
    throw new Error(MSG.USER.EXISTS);
  }

  const user = await User.create(validated);
  return user;
};

const login = async (validated) => {
  const { email, password } = validated;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    throw new Error(MSG.INVALID_CREDENTIALS);
  }
  return user;
};

exports.authService = {
  register,
  login,
};
