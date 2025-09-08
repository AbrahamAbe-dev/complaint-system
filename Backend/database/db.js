const { Sequelize } = require("sequelize");


const sequelize = new Sequelize('mydb', 'postgres', 'mercato22', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false,
});

    // Test DB connection
    async function testConnection() {
        try {
            await sequelize.authenticate();
            console.log('✅ Database Connected!.');
        } catch (error) {
            console.error('❌ No Connection with Database', error.message);
        }
    }

    testConnection();


module.exports = sequelize;