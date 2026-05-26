const express = require("express");
const { body } = require("express-validator");
const { getLogs, postLog } = require("../controllers/logs.controller");
const { protect } = require("../middleware/auth.middleware");
const { validateApiKey } = require("../middleware/apiKey.middleware");
const { validate } = require("../middleware/validate.middleware");

const router = express.Router({ mergeParams: true });

const postLogValidation = [
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Log message is required")
    .isLength({ max: 1000 })
    .withMessage("Message cannot exceed 1000 characters"),
  body("level")
    .notEmpty()
    .withMessage("Log level is required")
    .isIn(["INFO", "WARN", "ERROR"])
    .withMessage("Level must be one of: INFO, WARN, ERROR"),
];

router.get("/", protect, getLogs);

router.post("/", postLogValidation, validate, validateApiKey, postLog);

module.exports = router;
