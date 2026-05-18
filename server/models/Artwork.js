const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const Project = require("./Project");

const Artwork = sequelize.define("Artwork", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dateCreated: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

Artwork.belongsTo(Project, { foreignKey: "projectId" });
Project.hasMany(Artwork, { foreignKey: "projectId" });

module.exports = Artwork;
