const sendResponse = require("../utils/sendResponse");
const STATUS = require("../constants/statusCodes");
const MSG = require("../constants/messages");

const authorize = (...roles)=> {
    return (req, res, next)=> {
        if(!roles.includes(req.user.role)){
            return sendResponse(res, STATUS.FORBIDDEN, MSG.FORBIDDEN)
        }
        next();
    }
}

module.exports = authorize