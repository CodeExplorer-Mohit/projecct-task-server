const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const userExist = await User.findOne({ email });
  if (userExist)
    return res.status(400).json({ message: 'User already exists' });

  const user = await User.create({ name, email, password });
  const userObj = user.toObject();
  delete userObj.password;
  res.status(201).json({ token: generateToken(user), user: userObj });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password)))
    return res.status(400).json({ message: 'Invalid credentials' });

  const userObj = user.toObject();
  delete userObj.password;
  res.json({ token: generateToken(user), user: userObj });
};
