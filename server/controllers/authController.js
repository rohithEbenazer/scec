const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/authMiddleware');

const memoryUsers = new Map();

// Seed initial admin account
const initAdmin = async () => {
  const hash = await bcrypt.hash('admin123', 10);
  memoryUsers.set('admin@doctorbloodtest.com', {
    id: 'usr_admin',
    name: 'Medical Platform Administrator',
    email: 'admin@doctorbloodtest.com',
    passwordHash: hash,
    role: 'admin',
    tenantId: 'global',
    createdAt: new Date().toISOString()
  });
};
initAdmin();

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    if (memoryUsers.has(email.toLowerCase())) {
      return res.status(400).json({ success: false, message: 'User with this email already exists.' });
    }

    const hash = await bcrypt.hash(password, 10);
    const userId = `usr_${Date.now()}`;
    const newUser = {
      id: userId,
      name,
      email: email.toLowerCase(),
      passwordHash: hash,
      role: 'user',
      tenantId: 'global',
      createdAt: new Date().toISOString()
    };

    memoryUsers.set(email.toLowerCase(), newUser);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role, tenantId: newUser.tenantId },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const user = memoryUsers.get(email.toLowerCase());
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, tenantId: user.tenantId },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getMe = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated.' });
    }
    res.json({ success: true, user: req.user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { registerUser, loginUser, getMe };
