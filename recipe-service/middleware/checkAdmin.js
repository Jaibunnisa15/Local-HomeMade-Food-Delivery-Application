const checkAuth = require('./checkAuth');

module.exports = function checkAdmin(req, res, next) {
  // Ensure token is valid first
  checkAuth(req, res, () => {
    if (!req.user || req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
    next();
  });
};
