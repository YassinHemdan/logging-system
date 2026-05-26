const Developer = require("../models/Developer.model");
const Application = require("../models/Application.model");
const { sendError } = require("../utils/response.util");

const validateApiKey = async (req, res, next) => {
  try {
    const apiKey = req.headers["x-api-key"];

    if (!apiKey) {
      return sendError(
        res,
        401,
        "API key required. Provide it via the X-API-Key header.",
      );
    }

    const developer = await Developer.findOne({ apiKey });
    if (!developer) {
      return sendError(res, 401, "Invalid API key.");
    }

    const application = await Application.findOne({ name: req.params.name });
    if (!application) {
      return sendError(res, 404, `Application '${req.params.name}' not found.`);
    }

    if (application.developer.toString() !== developer._id.toString()) {
      return sendError(
        res,
        403,
        "You do not have permission to log to this application.",
      );
    }

    req.developer = developer;
    req.application = application;
    next();
  } catch (error) {
    return sendError(res, 500, "API key validation error.");
  }
};

module.exports = { validateApiKey };
