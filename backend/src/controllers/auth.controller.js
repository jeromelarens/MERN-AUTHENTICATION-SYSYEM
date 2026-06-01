const asyncHandler =
  require("../utils/asyncHandler");

const authService =
  require("../services/auth.service");

const registerUser =
  asyncHandler(async (req, res) => {

    const data =
      await authService.registerService(
        req.body
      );

    res.status(201).json(data);
});

const loginUser =
  asyncHandler(async (req, res) => {

    try {

      const data =
        await authService.loginService(
          req.body
        );

      res.status(200).json(data);

    } catch (error) {

      res.status(401).json({
        message: error.message,
      });
    }
});

const me =
  asyncHandler(async (req, res) => {

    res.status(200).json(
      req.user
    );
});

module.exports = {
  registerUser,
  loginUser,
  me,
};