const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { name, email, password, adminSecret } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ success: false, message: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    // Allow creating an admin if correct adminSecret provided
    const normalizedSecret = (adminSecret || '').trim();
    const systemSecret = (process.env.ADMIN_SECRET || 'adminsecret').trim();
    
    console.log('Registering user:', { name, email, providedSecret: normalizedSecret, systemSecret });
    
    const role = normalizedSecret === systemSecret ? 'admin' : 'user';
    const user = await User.create({ name, email, password: hashed, role });

    const safeUser = { id: user._id, name: user.name, email: user.email, role: user.role };
    res.status(201).json({ success: true, user: safeUser });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) return res.status(400).json({ success: false, message: 'Missing fields' });

    const user = await User.findOne({ email });
    if (!user) {
      console.log('Login failed: User not found', email);
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      console.log('Login failed: Password mismatch', email);
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }
    console.log('Login success for:', email, 'Role:', user.role);

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret123', { expiresIn: '7d' });
    const safeUser = { id: user._id, name: user.name, email: user.email, role: user.role };

    res.json({ success: true, token, user: safeUser });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
