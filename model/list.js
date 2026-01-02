const { DataTypes, UUIDV4 } = require("sequelize");
const sequelize = require("../lib/database-config");

const List = sequelize.define("List", {
  list: {
    type: DataTypes.ARRAY(DataTypes.JSONB),
    allowNull: false,
  },
  count: {
    type: DataTypes.BIGINT,
    allowNull: false,
  },
  linkedin_query: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  user_id: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: UUIDV4,
  },
});

module.exports = List;
