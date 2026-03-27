const checkAuth = require('./checkAuth');

module.exports = function checkAdmin(req, res, next) {
  checkAuth(req, res, () => {
    if (!req.user || req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
    next();
  });
};
