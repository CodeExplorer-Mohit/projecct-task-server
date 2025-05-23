// Add these inside authController.js OR in a new adminController.js if you want separation
const User = require('../models/User');

// @desc Get all users (admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password');
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }

  // const users = await User.find().select('-password');
  // res.json(users);
};

// @desc Add a new user (admin only)
exports.addUser = async (req, res) => {
  const { name, email, password, role } = req.body?.newUser;

  const userExist = await User.findOne({ email });
  if (userExist)
    return res.status(400).json({ message: 'User already exists' });

  const user = await User.create({ name, email, password, role });
  res.status(201).json({ message: 'User created successfully', user });
};

// @desc Delete a user by ID (admin only)
exports.deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted successfully' });
};
