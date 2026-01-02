const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("nimbus", "raahulprem", "nimbus-user", {
  host: "localhost",
  dialect: "postgres",
  logging: console.log,
});

module.exports = sequelize;
