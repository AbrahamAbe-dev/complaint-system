const crypto = require('crypto');
const { Op } = require('sequelize');
const ModuleLogin = require('../models/authModel/model_login');
const Session = require('../models/authModel/model_session');


// Generate token
function generateSessionToken(base) {
    const randomPart = crypto.randomBytes(16).toString('hex');
    const hash = crypto.createHash('sha256')
        .update(base + randomPart)
        .digest('hex');

    return hash;
}

// Login
async function login(username, password) {
    const user = await ModuleLogin.findOne({
        where: { username, password }
    });

    if (!user) throw new Error('Invalid username or password');

    user.is_logged_in = true;
    await user.save();

    const sessionToken = generateSessionToken(username);
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await Session.destroy({
        where: {
            expires_at: {
                [Op.lt]: new Date()
            }
        }
    });


    await Session.create({
        user_id: user.id,
        session_id: sessionToken,
        role: user.role,
        expires_at: expiresAt
    });

    return {
        session_token: sessionToken,
        expires_at: expiresAt,
        user: {
            id: user.id,
            username: user.username
        }
    };
}

// Logout
async function deleteSessionByToken(sessionToken) {
    const deleted = await Session.destroy({
        where: { session_id: sessionToken }
    });

    if (deleted === 0) {
        throw new Error('Session not found or already deleted');
    }
}




//Authorize
async function getUserRoleBySession(sessionToken) {
    const session = await Session.findOne({ where: { session_id: sessionToken } });
    if (!session) {
        throw new Error('Invalid session');
    }

    const user = await ModuleLogin.findByPk(session.user_id);
    if (!user) {
        throw new Error('User not found');
    }

    return user.role;
}


module.exports = {
    login,
    deleteSessionByToken,
    getUserRoleBySession
};
