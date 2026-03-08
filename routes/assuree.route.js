const express = require("express");
const router = express.Router();

const Assure = require("../modules/assuree");

// récupérer tous les assurés
router.get("/", async (req, res) => {
  try {
    const assures = await Assure.find();
    res.json(assures);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ajouter un assuré
router.post("/", async (req, res) => {
  try {
    const assure = new Assure(req.body);
    const saved = await assure.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// récupérer par id
router.get("/:assureeId", async (req, res) => {
  try {
    const assure = await Assure.findById(req.params.assureeId);
    res.json(assure);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// modifier
router.put("/:assureeId", async (req, res) => {
  try {
    const assure = await Assure.findByIdAndUpdate(
      req.params.assureeId,
      req.body,
      { new: true }
    );
    res.json(assure);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// supprimer
router.delete("/:assureeId", async (req, res) => {
  try {
    await Assure.findByIdAndDelete(req.params.assureeId);
    res.json({ message: "Assuré supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;