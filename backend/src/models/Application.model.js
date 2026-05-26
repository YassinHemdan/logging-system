const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Application name is required"],
      unique: true,
      trim: true,
      validate: {
        validator: (v) => !/\s/.test(v),
        message: "Application name must not contain whitespace",
      },
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name cannot exceed 50 characters"],
    },

    developer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Developer",
      required: true,
    },
  },
  { timestamps: true },
);

applicationSchema.index({ developer: 1 });

module.exports = mongoose.model("Application", applicationSchema);
