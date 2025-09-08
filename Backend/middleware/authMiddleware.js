function requireLogin(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.status(401).send('Unauthorized');
    }
    next();
}

module.exports = { requireLogin };
