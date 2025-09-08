const sequelize = require('../../database/db');
const { DataTypes, Model } = require('sequelize');
const ModuleLogin = require('./model_login')

class Session extends Model {

    // Association
    static associate() {
        // Each session belongs to one user
        this.belongsTo(ModuleLogin, {
            foreignKey: 'user_id',
            as: 'user'
        });
    }
}

Session.init({
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: ModuleLogin,
            key: 'id'
        }
    },
    session_id: {
        type: DataTypes.STRING,
        allowNull: false
    },
    expires_at: {
        type: DataTypes.DATE,
        allowNull: false
    }

}, {
    sequelize,
    modelName: 'Session',
    tableName: 'Sessions',
    timestamps: true
});


// Call associate method
Session.associate();

module.exports = Session;