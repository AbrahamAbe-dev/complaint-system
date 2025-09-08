const sequelize = require('../../database/db');
const { DataTypes, Model } = require('sequelize');


class ModuleLogin extends Model {

    // Association
    static associate(models) {
        // One user can have many sessions
        this.hasMany(models.Session, {
            foreignKey: 'user_id',
            as: 'sessions'
        });
    }
}


ModuleLogin.init({
        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        role: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isIn: [['admin', 'operator', 'monitor']]
            }
        },
        last_logout_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    },
    {
        sequelize,
        modelName: 'ModuleLogin',
        tableName: 'UserLogin',
        timestamps: true,
        underscored: false
    });






module.exports = ModuleLogin;