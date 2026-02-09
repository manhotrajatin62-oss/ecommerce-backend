const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");

const validate = (schema) => (req, res, next) => {
  try {
    req.validatedData = schema.parse(req.body);
    next();
  } catch (err) {
    const formattedErrors = err.issues.map((e) => ({
      field: e.path.join("."),
      message: e.message,
    }));

    return sendResponse(res, STATUS.BAD_REQUEST, MSG.VALIDATION_ERROR, {
      errors: formattedErrors,
    });
  }
};

module.exports = validate;
