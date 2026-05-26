const express = require("express");
const { body } = require("express-validator");
const {
  getAllApplications,
  getApplicationByName,
  createApplication,
  deleteApplication,
} = require("../controllers/applications.controller");
const { protect } = require("../middlewares/auth.middleware");
const { validate } = require("../middlewares/validate.middleware");

const router = express.Router();

router.use(protect);

const createAppValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Application name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters")
    .matches(/^\S+$/)
    .withMessage("Application name must not contain whitespace"),
];

router.get("/", getAllApplications);
router.post("/", createAppValidation, validate, createApplication);
router.get("/:name", getApplicationByName);
router.delete("/:name", deleteApplication);

module.exports = router;
