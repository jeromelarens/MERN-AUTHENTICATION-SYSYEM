const User = require("../models/user.model");

const getProfileService = async (id) => {
  return await User.findById(id).select("-password");
};

module.exports = {
  getProfileService,
};
