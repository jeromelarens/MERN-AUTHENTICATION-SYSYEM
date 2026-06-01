const bcrypt = require("bcryptjs");

const User = require("../models/user.model");

const generateToken = require("../utils/generateToken");

const registerService = async (data) => {

  const {
    name,
    email,
    password,
  } = data;

  const existingUser =
    await User.findOne({ email });

  if (existingUser) {

    throw new Error(
      "User already exists"
    );
  }

  const salt =
    await bcrypt.genSalt(10);

  const hashedPassword =
    await bcrypt.hash(
      password,
      salt
    );

  const user =
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

  const token =
    generateToken(user._id);

  return {
    token,

    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};

const loginService = async (data) => {

  const {
    email,
    password,
  } = data;

  const user =
    await User.findOne({ email });

  if (!user) {

    throw new Error(
      "User not found"
    );
  }

  const isMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isMatch) {

    throw new Error(
      "Invalid credentials"
    );
  }

  const token =
    generateToken(user._id);

  return {
    token,

    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};

module.exports = {
  registerService,
  loginService,
};