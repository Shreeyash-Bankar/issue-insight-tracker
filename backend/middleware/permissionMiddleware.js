const permission = require("./permissions")

function checkPermission(requiredAction) {
    return (req, res, next) => {
        try {
            const userRole = req.user.role;
            const allowedActions = permission[userRole]

            if (!allowedActions) {
                return res.status(403).json({ error: "Role not recognized" })
            }

            if (allowedActions.includes("*")) {
                return next();
            }

            if (!allowedActions.includes(requiredAction)) {
                return res.status(403).json({ error: "Access Denied" })
            }
            


            next()
        } catch (error) {
            res.status(500).json({ error: "internal server error" })
        }
    }
}

module.exports = checkPermission;