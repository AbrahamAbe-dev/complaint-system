const Session = require('../models/authModel/model_session');
const { Op } = require('sequelize');

function startSessionCleanup(intervalMs = 60 * 60 * 1000) {
    setInterval(async () => {
        try {
            const deletedCount = await Session.destroy({
                where: {
                    expires_at: { [Op.lt]: new Date() }
                }
            });

            if (deletedCount > 0) {
                console.log(`🧹 Cleaned ${deletedCount} expired session(s)`);
            }
        } catch (err) {
            console.error('Session cleanup error:', err.message);
        }
    }, intervalMs);
}

module.exports = startSessionCleanup;
