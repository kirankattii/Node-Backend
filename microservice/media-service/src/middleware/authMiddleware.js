const logger = require("../utils/logger");

const authenticateReq = (req, res, next) => {
    const userId = req.headers["x-user-id"]

    if (!userId) {
        logger.warn(`Access attempted withour user ID`)
        return res.status(401).json({
            success: false,
            message: "Authentication Required! Pls login to continue"
        })
    }
    req.user = { userId }
    next()
}

module.exports = { authenticateReq }