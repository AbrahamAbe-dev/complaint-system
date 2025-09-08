const  ModuleUsers  = require('../models/complaintModel/model_users');


async function getAllUsers (req, res) {
    try {
        const users = await ModuleUsers.findAll();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};




async function createUser (req, res) {
    try {
        const { username, role } = req.body;
        const user = await ModuleUsers.create({ username, role });
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};





module.exports = {
    getAllUsers,
    createUser
}