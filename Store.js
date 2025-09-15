const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const User = require('./User');

const Store = sequelize.define('Store', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(120), allowNull: false },
  email: { type: DataTypes.STRING(120), allowNull: true },
  address: { type: DataTypes.STRING(400) },
});

Store.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });

module.exports = Store;
