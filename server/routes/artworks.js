const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  createArtwork,
  getAllArtworks,
  updateArtwork,
  deleteArtwork,
} = require("../controllers/artworksController");

router.post("/", auth, createArtwork);
router.get("/", auth, getAllArtworks);
router.put("/:id", auth, updateArtwork);
router.delete("/:id", auth, deleteArtwork);

module.exports = router;
