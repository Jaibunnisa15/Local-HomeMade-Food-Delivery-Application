const express = require('express');
const router = express.Router();
const { addRecipe, getRecipes, getRecipeById, addReview } = require('../controllers/recipeController');
const checkAdmin = require('../middleware/checkAdmin');

// Only admin can add recipes
router.post('/', checkAdmin, addRecipe);
router.get('/', getRecipes);
router.get('/:id', getRecipeById);
router.post('/:id/reviews', addReview);

module.exports = router;
