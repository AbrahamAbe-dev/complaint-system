const { Model, DataTypes } = require('sequelize');
const sequelize = require('../../database/db');


class ModuleComment extends Model {}

ModuleComment.init({

    message: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    sender_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    receiver_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

}, {
    sequelize,
    modelName: 'ModuleComment',
    tableName: 'comments',
    timestamps: true
});





module.exports = ModuleComment;






// Table Association
const ModuleComplaints= require('./model_complaints');
const ModuleUsers = require('./model_users');

ModuleComment.belongsTo(ModuleComplaints, { foreignKey: 'complaint_id', as: 'Complaint'});

ModuleComment.belongsTo(ModuleUsers, { foreignKey: 'sender_id', as: 'Sender'});
ModuleComment.belongsTo(ModuleUsers, { foreignKey: 'receiver_id', as: 'Receiver' });

