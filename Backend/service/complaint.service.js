const ModuleComplaints = require('../models/complaintModel/model_complaints');
const ModuleUsers = require('../models/complaintModel/model_users');
const ModuleComment = require('../models/complaintModel/model_comment');


async function getComplaintById(complaint_id) {
    return await ModuleComplaints.findByPk(complaint_id, {
        include: [
            { model: ModuleUsers, as: 'Creator', attributes: ['id', 'username', 'role'] },
            { model: ModuleUsers, as: 'Assigner', attributes: ['id', 'username', 'role'] },
            {
                model: ModuleComment,
                as: 'Comments',
                include: [
                    { model: ModuleUsers, as: 'Sender', attributes: ['id', 'username'] },
                    { model: ModuleUsers, as: 'Receiver', attributes: ['id', 'username'] }
                ]
            }
        ]
    });
}

module.exports = { getComplaintById };
