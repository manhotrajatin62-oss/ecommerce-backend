const validate = (schema) => (req, res, next) => {
  try {
    req.validatedData = schema.parse(req.body);
    next();
  } catch (err) {
    const formattedErrors = err.issues.map((e) => ({
      field: e.path.join("."),
      message: e.message
    }));

    return res.status(400).json({
      message: "Validation failed",
      errors: formattedErrors
    });
  }
};

module.exports = validate;
