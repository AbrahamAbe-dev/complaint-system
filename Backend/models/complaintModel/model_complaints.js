const { Model, DataTypes } = require('sequelize');
const sequelize = require('../../database/db');


class ModuleComplaints extends Model {}


    ModuleComplaints.init({

      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      description: {
        type: DataTypes.STRING,
        allowNull: false
      },
      status: {
        type: DataTypes.ENUM('open', 'in progress', 'resolved', 'closed'),
        allowNull: false
      },
      created_by_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      assigned_user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      }

    }, {
      sequelize,
      modelName: 'ModuleComplaints',
      tableName: 'complaints',
      timestamps: true
    });



module.exports = ModuleComplaints;







// Table Association
const ModuleComment = require('./model_comment');
const ModuleUsers = require('./model_users');

ModuleComplaints.belongsTo(ModuleUsers, { foreignKey: 'created_by_id', as: 'Creator'});
ModuleComplaints.belongsTo(ModuleUsers, { foreignKey: 'assigned_user_id', as: 'Assigner'});

ModuleComplaints.hasMany(ModuleComment, { foreignKey: 'complaint_id', as: 'Comments' });



