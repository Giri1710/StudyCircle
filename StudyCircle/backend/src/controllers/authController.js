const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { signToken } = require('../middleware/authMiddleware');

// Shape the frontend stores in localStorage ("sc_user"): note `id`, not `_id`.
const publicUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  department: u.department,
  interests: u.interests,
});

const cleanInterests = (value) =>
  Array.isArray(value)
    ? value.map((x) => String(x).trim()).filter(Boolean).slice(0, 10)
    : [];

exports.register = async (req, res) => {
  const { name, email, password, department = '', interests = [] } = req.body;
  const normalized = email.toLowerCase();

  if (await User.findOne({ email: normalized })) {
    return res.status(409).json({ message: 'Email already registered' });
  }

  const user = await User.create({
    name,
    email: normalized,
    password: await bcrypt.hash(password, 12),
    department: String(department).trim().slice(0, 80),
    interests: cleanInterests(interests),
  });

  res.status(201).json({ token: signToken(user._id), user: publicUser(user) });
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  res.json({ token: signToken(user._id), user: publicUser(user) });
};

exports.cleanInterests = cleanInterests;
