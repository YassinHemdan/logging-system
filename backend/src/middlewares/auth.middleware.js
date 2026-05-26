const jwt = require("jsonwebtoken");
const Developer = require("../models/Developer.model");
const { sendError } = require("../utils/response.util");

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return sendError(res, 401, "Not authenticated. Please log in.");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const developer = await Developer.findById(decoded.id);
    if (!developer) {
      return sendError(
        res,
        401,
        "The account belonging to this token no longer exists.",
      );
    }

    req.developer = developer;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return sendError(res, 401, "Invalid token. Please log in again.");
    }
    if (error.name === "TokenExpiredError") {
      return sendError(
        res,
        401,
        "Your session has expired. Please log in again.",
      );
    }
    return sendError(res, 500, "Authentication error.");
  }
};

module.exports = { protect };
