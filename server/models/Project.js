const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./User");

const Project = sequelize.define("Project", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  artworkType: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "in progress",
  },
});

Project.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Project, { foreignKey: "userId" });

module.exports = Project;
