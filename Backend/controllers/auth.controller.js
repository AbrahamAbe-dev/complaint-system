const AuthService = require("../service/authService");

// Login Controller
const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password required' });
    }

    try {
        const user = await AuthService.login(username, password);


        // Set session with user ID
        req.session.userId = user.user.id;

        res.status(200).json({ message: 'Login successful', ...user });
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};

// Logout Controller
const logout = async (req, res) => {
    const { session_id } = req.body;

    if (!session_id) {
        return res.status(400).json({ message: 'session_id is required' });
    }

    try {
        await AuthService.deleteSessionByToken(session_id);
        req.session.destroy(err => {
            if (err) return res.status(500).json({ message: 'Failed to destroy session' });
            res.clearCookie('connect.sid');
            res.status(200).json({ message: 'Session deleted successfully' });
        });
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};

// Dashboard (for authenticated users)
const dashboard = async (req, res) => {
    res.json({
        message: `Welcome ${req.user.username}, you're authenticated.`,
        user: req.user
    });
};


async function checkAuthorization(req, res) {
    try {
        const role = req.userRole;
        return res.status(200).json({
            message: 'Authorized',
            role: role,
            user: req.user

        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}


module.exports = {
    login,
    logout,
    dashboard,
    checkAuthorization
};
