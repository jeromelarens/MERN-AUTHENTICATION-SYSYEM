const asyncHandler = require("../utils/asyncHandler");
const userService = require("../services/user.service");

const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getProfileService(req.user.id);
  res.status(200).json(user);
});

module.exports = {
  getProfile,
};
