const User = require('../models/User');

exports.addFavorite = async (req, res) => {
  try {
    console.log('addFavorite called --', { method: req.method, url: req.originalUrl, body: req.body, auth: req.headers && req.headers.authorization });
    const { userId, recipeId } = req.body;
    if (!userId || !recipeId) return res.status(400).json({ success: false, message: 'Missing fields' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    // toggle favorite
    const exists = user.favorites && user.favorites.includes(String(recipeId));
    if (exists) {
      user.favorites = user.favorites.filter(f => String(f) !== String(recipeId));
    } else {
      user.favorites = user.favorites || [];
      user.favorites.push(String(recipeId));
    }

    await user.save();
    res.json({ success: true, favorites: user.favorites, action: exists ? 'removed' : 'added' });
  } catch (err) {
    console.error('Add favorite error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    res.json({ success: true, favorites: user.favorites || [] });
  } catch (err) {
    console.error('Get favorites error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Get user by id error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { name, email, role, address, paymentMethods } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    if (name) user.name = name;
    if (email) user.email = email;
    if (role) user.role = role;
    if (address !== undefined) user.address = address;
    if (paymentMethods) user.paymentMethods = paymentMethods;

    await user.save();
    const updatedUser = await User.findById(user._id).select('-password');
    res.json({ success: true, user: updatedUser });
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
