const Application = require("../models/Application.model");
const Log = require("../models/Log.model");
const { sendSuccess, sendError } = require("../utils/response.util");

const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      developer: req.developer._id,
    }).sort({ createdAt: -1 });

    return sendSuccess(res, 200, "Applications fetched successfully.", {
      count: applications.length,
      applications,
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

const getApplicationByName = async (req, res) => {
  try {
    const application = await Application.findOne({ name: req.params.name });

    if (!application) {
      return sendError(res, 404, `Application '${req.params.name}' not found.`);
    }

    if (application.developer.toString() !== req.developer._id.toString()) {
      return sendError(
        res,
        403,
        "You do not have permission to access this application.",
      );
    }

    return sendSuccess(res, 200, "Application fetched successfully.", {
      application,
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

const createApplication = async (req, res) => {
  try {
    const { name } = req.body;

    const existing = await Application.findOne({ name });
    if (existing) {
      return sendError(
        res,
        409,
        `Application name '${name}' is already taken.`,
      );
    }

    const application = await Application.create({
      name,
      developer: req.developer._id,
    });

    return sendSuccess(res, 201, "Application created successfully.", {
      application,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)[0].message;
      return sendError(res, 422, message);
    }
    return sendError(res, 500, error.message);
  }
};

const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOne({ name: req.params.name });

    if (!application) {
      return sendError(res, 404, `Application '${req.params.name}' not found.`);
    }

    if (application.developer.toString() !== req.developer._id.toString()) {
      return sendError(
        res,
        403,
        "You do not have permission to delete this application.",
      );
    }

    await Log.deleteMany({ application: application._id });
    await application.deleteOne();

    return sendSuccess(
      res,
      200,
      `Application '${req.params.name}' and all its logs deleted.`,
    );
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  getAllApplications,
  getApplicationByName,
  createApplication,
  deleteApplication,
};
