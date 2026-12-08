const User = require('../models/User');
const { cleanInterests } = require('./authController');

// Frontend expects the user object directly (not wrapped), without password.
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.userId).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const updates = {};
  if (typeof req.body.name === 'string') {
    const name = req.body.name.trim();
    if (name.length < 2 || name.length > 60) {
      return res.status(400).json({ message: 'Name must be 2–60 characters' });
    }
    updates.name = name;
  }
  if (typeof req.body.department === 'string') {
    updates.department = req.body.department.trim().slice(0, 80);
  }
  if (Array.isArray(req.body.interests)) {
    updates.interests = cleanInterests(req.body.interests);
  }

  // The User model's toJSON removes the password hash from the response.
  const user = await User.findByIdAndUpdate(req.userId, updates, {
    new: true,
    runValidators: true,
  });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};
