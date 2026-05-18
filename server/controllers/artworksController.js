const Artwork = require("../models/Artwork");
const Project = require("../models/Project");

const createArtwork = async (req, res) => {
  try {
    const { projectId, title, dateCreated, description } = req.body;

    if (!projectId || !title || !dateCreated) {
      return res
        .status(400)
        .json({ message: "Project ID, title, and date created are required" });
    }

    const project = await Project.findOne({
      where: { id: projectId, userId: req.user.id },
    });

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const artwork = await Artwork.create({
      projectId,
      title,
      dateCreated,
      description,
    });

    res.status(201).json(artwork);
  } catch (error) {
    console.error("Create artwork error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllArtworks = async (req, res) => {
  try {
    const artworks = await Artwork.findAll({
      include: {
        model: Project,
        where: { userId: req.user.id },
      },
    });

    res.status(200).json(artworks);
  } catch (error) {
    console.error("Get all artworks error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findOne({
      where: { id: req.params.id },
      include: {
        model: Project,
        where: { userId: req.user.id },
      },
    });

    if (!artwork) {
      return res.status(404).json({ message: "Artwork not found" });
    }

    const { title, dateCreated, description } = req.body;

    await artwork.update({ title, dateCreated, description });

    res.status(200).json(artwork);
  } catch (error) {
    console.error("Update artwork error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findOne({
      where: { id: req.params.id },
      include: {
        model: Project,
        where: { userId: req.user.id },
      },
    });

    if (!artwork) {
      return res.status(404).json({ message: "Artwork not found" });
    }

    await artwork.destroy();

    res.status(200).json({ message: "Artwork deleted successfully" });
  } catch (error) {
    console.error("Delete artwork error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createArtwork,
  getAllArtworks,
  updateArtwork,
  deleteArtwork,
};
