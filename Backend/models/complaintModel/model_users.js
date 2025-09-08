const { Model, DataTypes } = require('sequelize');
const sequelize = require('../../database/db');


class ModuleUsers extends Model {}

    ModuleUsers.init({
            username: {
                type: DataTypes.STRING,
                allowNull:false
            },
            role: {
                type: DataTypes.ENUM('admin', 'operator', 'monitor'),
                allowNull: false
            }

        },{
            sequelize,
            modelName: 'ModuleUsers',
            tableName: 'users',
            timestamps: true
        });




module.exports = ModuleUsers;







// Table Association
const ModuleComplaints= require('./model_complaints');
const ModuleComment = require('./model_comment');

ModuleUsers.hasMany(ModuleComplaints, { foreignKey: 'created_by_id', as: 'CreatedComplaints'});
ModuleUsers.hasMany(ModuleComplaints, { foreignKey: 'assigned_user_id', as: 'AssignedComplaints'});


ModuleUsers.hasMany(ModuleComment, { foreignKey: 'sender_id', as: 'SentMessages' });
ModuleUsers.hasMany(ModuleComment, { foreignKey: 'receiver_id', as: 'ReceivedMessages'});
