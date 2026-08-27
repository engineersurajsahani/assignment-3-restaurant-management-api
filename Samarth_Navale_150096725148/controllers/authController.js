const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/Users");

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username) {
      return res.status(400).json({ message: "username is required!" });
    } else if (!email) {
      return res.status(400).json({ message: "email is required!" });
    } else if (!password) {
      return res.status(400).json({ message: "password is required!" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "password must be at least 6 characters!" });
    }

    const duplicateUsername = await UserModel.findOne({ username });
    if (duplicateUsername) {
      return res
        .status(400)
        .json({ message: "this username already exists!!" });
    }

    const duplicateEmail = await UserModel.findOne({ email });
    if (duplicateEmail) {
      return res
        .status(400)
        .json({ message: "this email already exists!!!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await UserModel.create({
      username,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "user created successfully!!!!",
      user: {
        id: createdUser._id,
        username: createdUser.username,
        email: createdUser.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({ message: "email is required!" });
    } else if (!password) {
      return res.status(400).json({ message: "password is required!" });
    }

    const foundUser = await UserModel.findOne({ email });
    if (!foundUser) {
      return res.status(401).json({ message: "invalid credentials!" });
    }

    const isPasswordMatched = await bcrypt.compare(password, foundUser.password);
    if (!isPasswordMatched) {
      return res.status(401).json({ message: "invalid credentials!" });
    }

    const authToken = jwt.sign({ id: foundUser._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    });

    return res.status(200).json({
      message: "Login successful!!!",
      token: authToken,
      user: {
        id: foundUser._id,
        username: foundUser.username,
        email: foundUser.email,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = { registerUser, loginUser };
