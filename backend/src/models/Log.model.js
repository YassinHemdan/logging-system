const mongoose = require("mongoose");

const LOG_LEVELS = ["INFO", "WARN", "ERROR"];

const logSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: [true, "Log message is required"],
      trim: true,
      maxlength: [1000, "Log message cannot exceed 1000 characters"],
    },
    level: {
      type: String,
      required: [true, "Log level is required"],
      enum: {
        values: LOG_LEVELS,
        message: `Level must be one of: ${LOG_LEVELS.join(", ")}`,
      },
    },
    count: {
      type: Number,
      default: 1,
      min: 1,
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
    },
  },
  { timestamps: true },
);

logSchema.index({ application: 1 });
logSchema.index({ application: 1, message: 1, level: 1 });
logSchema.index({ message: "text" });

module.exports = mongoose.model("Log", logSchema);
