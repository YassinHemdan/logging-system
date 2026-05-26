const Log = require("../models/Log.model");
const Application = require("../models/Application.model");
const { sendSuccess, sendError } = require("../utils/response.util");

const getLogs = async (req, res) => {
  try {
    const application = await Application.findOne({ name: req.params.name });

    if (!application) {
      return sendError(res, 404, `Application '${req.params.name}' not found.`);
    }

    if (application.developer.toString() !== req.developer._id.toString()) {
      return sendError(
        res,
        403,
        "You do not have permission to view these logs.",
      );
    }

    const filter = { application: application._id };

    if (req.query.level) {
      const validLevels = ["INFO", "WARN", "ERROR"];
      if (!validLevels.includes(req.query.level.toUpperCase())) {
        return sendError(
          res,
          422,
          `Invalid level. Must be one of: ${validLevels.join(", ")}`,
        );
      }
      filter.level = req.query.level.toUpperCase();
    }

    if (req.query.search) {
      filter.message = { $regex: req.query.search, $options: "i" };
    }

    let sort = {};
    const sortParam = req.query.sort || "recent";

    if (sortParam === "count") {
      sort = { count: -1 };
    } else {
      sort = { updatedAt: -1 };
    }

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const [total, logs] = await Promise.all([
      Log.countDocuments(filter),
      Log.find(filter).sort(sort).skip(skip).limit(limit),
    ]);

    const totalPages = Math.ceil(total / limit);

    return sendSuccess(res, 200, "Logs fetched successfully.", {
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
      logs,
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

const postLog = async (req, res) => {
  try {
    const { message, level } = req.body;
    const application = req.application;

    const log = await Log.findOneAndUpdate(
      { application: application._id, message, level },
      {
        $inc: { count: 1 },

        $setOnInsert: {
          application: application._id,
          message,
          level,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    const isNew = log.count === 1;

    return sendSuccess(
      res,
      isNew ? 201 : 200,
      isNew ? "Log created." : `Log updated. Occurrence count: ${log.count}.`,
      { log },
    );
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)[0].message;
      return sendError(res, 422, message);
    }
    return sendError(res, 500, error.message);
  }
};

module.exports = { getLogs, postLog };
