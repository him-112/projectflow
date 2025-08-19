const { check, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const validateRegistration = [
  check("username", "Username is required").not().isEmpty().trim().escape(),

  check("email", "Please include a vaild email").isEmail().normalizeEmail(),

  check("password", "Password must be 6 or more characters").isLength({
    min: 6,
  }),

  handleValidationErrors,
];

const validateLogin = [
  check("email", "Please include valid email").isEmail().normalizeEmail(),

  check("password", "Password is required").exists(),

  handleValidationErrors,
];

module.exports = {
  validateRegistration,
  validateLogin,
};
