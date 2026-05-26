const jwt = require("jsonwebtoken");
const Developer = require("../models/Developer.model");
const { sendSuccess, sendError } = require("../utils/response.util");

const signTokenAndSetCookie = (res, developerId) => {
  const token = jwt.sign({ id: developerId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge:
      parseInt(process.env.COOKIE_EXPIRES_IN || "7") * 24 * 60 * 60 * 1000,
  });

  return token;
};

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingDeveloper = await Developer.findOne({
      $or: [{ email }, { username }],
    });

    if (existingDeveloper) {
      const field =
        existingDeveloper.email === email.toLowerCase() ? "email" : "username";
      return sendError(
        res,
        409,
        `A developer with this ${field} already exists.`,
      );
    }

    const developer = await Developer.create({ username, email, password });
    const token = signTokenAndSetCookie(res, developer._id);

    return sendSuccess(res, 201, "Account created successfully.", {
      token,
      developer: {
        id: developer._id,
        username: developer.username,
        email: developer.email,
        apiKey: developer.apiKey,
      },
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const developer = await Developer.findOne({ email }).select("+password");

    if (!developer || !(await developer.comparePassword(password))) {
      return sendError(res, 401, "Invalid email or password.");
    }

    const token = signTokenAndSetCookie(res, developer._id);

    return sendSuccess(res, 200, "Logged in successfully.", {
      token,
      developer: {
        id: developer._id,
        username: developer.username,
        email: developer.email,
        apiKey: developer.apiKey,
      },
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

const logout = (req, res) => {
  res.cookie("token", "", { httpOnly: true, expires: new Date(0) });
  return sendSuccess(res, 200, "Logged out successfully.");
};

const getMe = async (req, res) => {
  return sendSuccess(res, 200, "Developer profile fetched.", {
    id: req.developer._id,
    username: req.developer.username,
    email: req.developer.email,
    apiKey: req.developer.apiKey,
    createdAt: req.developer.createdAt,
  });
};

module.exports = { register, login, logout, getMe };
