const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  username: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  }, 
  phone: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true,
  }, 
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = User;
