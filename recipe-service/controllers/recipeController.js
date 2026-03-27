const Recipe = require('../models/Recipe');

exports.addRecipe = async (req, res) => {
  try {
    const { title, description, price, image, createdBy } = req.body;
    if (!title || price == null) return res.status(400).json({ success: false, message: 'Missing fields' });

    const recipe = await Recipe.create({ title, description, price, image, createdBy });
    res.status(201).json({ success: true, recipe });
  } catch (err) {
    console.error('Add recipe error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json({ success: true, recipes });
  } catch (err) {
    console.error('Get recipes error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found' });
    res.json({ success: true, recipe });
  } catch (err) {
    console.error('Get recipe by id error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.addReview = async (req, res) => {
  try {
    const { rating, comment, userId, userName } = req.body;
    if (!rating || !comment || !userId) {
      return res.status(400).json({ success: false, message: 'Missing review fields' });
    }

    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ success: false, message: 'Recipe not found' });

    const alreadyReviewed = recipe.reviews.find(r => r.userId === userId);
    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this recipe' });
    }

    const review = { userId, userName: userName || 'User', rating: Number(rating), comment };
    recipe.reviews.push(review);
    recipe.numReviews = recipe.reviews.length;
    recipe.averageRating = recipe.reviews.reduce((acc, item) => item.rating + acc, 0) / recipe.reviews.length;

    await recipe.save();
    res.status(201).json({ success: true, message: 'Review added', recipe });
  } catch (err) {
    console.error('Add review error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
