const { Sequelize } = require('sequelize');
const config = require('../utils/config');

const sequelize = new Sequelize(config.database.name, config.database.username, config.database.password, {
  host: config.database.host,
  port: config.database.port,
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database authentication');
  } catch (error) {
    console.log('Error in connectDB: ', error.message);
  }
};

connectDB();

module.exports = sequelize;
