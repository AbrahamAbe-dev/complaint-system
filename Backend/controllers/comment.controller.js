const ModuleComment = require('../models/complaintModel/model_comment');



async function createComment (req, res) {
    try {
        const { message, sender_id, receiver_id, complaint_id } = req.body;
        const comment = await ModuleComment.create({
            message,
            sender_id,
            receiver_id,
            complaint_id
        });
        res.status(201).json(comment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


module.exports = {
    createComment
}