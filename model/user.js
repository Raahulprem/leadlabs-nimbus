const { DataTypes } = require("sequelize");
const sequelize = require("../lib/database-config");

const User = sequelize.define("User", {
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  // first_name: {
  //   type: DataTypes.STRING,
  //   allowNull: false,
  // },
  // last_name: {
  //   type: DataTypes.STRING,
  //   allowNull: false,
  // },
  // profile_url: {
  //   type: DataTypes.STRING,
  //   allowNull: false,
  // },
  // available_credit: {
  //   type: DataTypes.INTEGER,
  //   defaultValue: 500,
  //   allowNull: false,
  // },
  // used_credits: {
  //   type: DataTypes.INTEGER,
  //   defaultValue: 0,
  //   allowNull: false,
  // },
  linkedin_token: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  linkedin_cookie: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  li_a: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  li_at: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  li_ep_auth_context: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  bscookie: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
});

module.exports = User;
