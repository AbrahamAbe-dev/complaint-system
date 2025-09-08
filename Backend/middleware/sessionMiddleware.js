const Session = require('../models/authModel/model_session');
const ModuleLogin = require('../models/authModel/model_login'); // user model
const { Op } = require('sequelize');
const { getUserRoleBySession } = require('../service/authService')



async function requireSessionToken(req, res, next) {

    // Read Authorization header
    const authHeader = req.headers['authorization'];

    // Checks If the Header Is Missing
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Missing or invalid Authorization header' });
    }

    // Extracts the Session Token
    const sessionToken = authHeader.split(' ')[1];

    try {
        const session = await Session.findOne({
            where: {
                session_id: sessionToken,
                expires_at: {
                    [Op.gt]: new Date()  // Valid (not expired)
                }
            },
            include: [{ model: ModuleLogin, as: 'user' }]
            // Make sure `Session.belongsTo(ModuleLogin, { as: 'user' })` is defined
        });

        if (!session) {
            return res.status(401).json({ message: 'Session not found or expired' });
        }

        const user = await ModuleLogin.findByPk(session.user_id, {
            attributes: { exclude: ['password'] } // exclude password field
        });

        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        req.user = user; // attach user to request
        req.sessionToken = sessionToken; // optionally store token too

        next();
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}




// Authorize
async function authorizeRole(req, res, next) {
    try {
        // Read Authorization header
        const authHeader = req.headers['authorization'];

        // Checks If the Header Is Missing
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing or invalid Authorization header' });
        }

        // Extract session token
        const sessionToken = authHeader.split(' ')[1];

        const session = await Session.findOne({ where: { session_id: sessionToken } });

        if (!session) {
            return res.status(401).json({ message: 'Invalid session' });
        }

        const user = await ModuleLogin.findByPk(session.user_id, {
            attributes: { exclude: ['password'] }
        });

        const role = await getUserRoleBySession(sessionToken);


        req.userRole = role;
        req.user = user;


        next();
    } catch (err) {
        return res.status(403).json({ message: err.message || 'Unauthorized' });
    }
}


module.exports = {
    requireSessionToken,
    authorizeRole
};
