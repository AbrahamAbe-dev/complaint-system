const { getComplaintById } = require('../service/complaint.service');
const ModuleUsers  = require('../models/complaintModel/model_users');
const ModuleComplaints  = require('../models/complaintModel/model_complaints');




async function createComplaint (req, res) {
    try {
        const { title, description, complaint_id, status, created_by_id, assigned_user_id } = req.body;
        const complaint = await ModuleComplaints.create({
            title,
            description,
            status,
            created_by_id,
            assigned_user_id,
        });
        res.status(201).json(complaint);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};





async function handleGetComplaint(req, res) {
    try {
        const { id } = req.params;
        const complaint = await getComplaintById(id);
        if (!complaint) return res.status(404).json({ message: 'Complaint not found' });

        res.json(complaint);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}




// Read All, Read by ID (with relations), Delete by ID
async function getAllComplaints (req, res) {
    try {
        const complaints = await ModuleComplaints.findAll({
            include: [
                { model: ModuleUsers, as: 'Creator', attributes: ['id', 'username'] },
                { model: ModuleUsers, as: 'Assigner', attributes: ['id', 'username'] },
            ],
        });
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};





module.exports = {
    createComplaint,
    handleGetComplaint,
    getAllComplaints

};
