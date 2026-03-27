const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const checkAdmin = require('../middleware/checkAdmin');

// GET all recipes (admin)
router.get('/recipes', checkAdmin, async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE a recipe (admin)
router.delete('/recipes/:id', checkAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Recipe.findByIdAndDelete(id);
    if (!doc) return res.status(404).json({ success: false, message: 'Recipe not found' });
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a recipe (admin)
router.put('/recipes/:id', checkAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body || {};
    const doc = await Recipe.findByIdAndUpdate(id, updates, { new: true });
    if (!doc) return res.status(404).json({ success: false, message: 'Recipe not found' });
    res.json({ success: true, recipe: doc });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;