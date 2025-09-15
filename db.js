const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false, // ✅ disable SQL logging in console
    define: {
      freezeTableName: true, // ✅ prevent plural table names
      timestamps: true       // ✅ enable createdAt, updatedAt
    }
  }
);

module.exports = sequelize;
