const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    const user = new User({ name, email, password });
    await user.save();

    res.status(201).json({ message: 'User registered successfully', user });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
  
    try {
      console.log('Login API Request Body:', req.body); // Log the incoming request body
  
      const user = await User.findOne({ email });
      if (!user) {
        console.error('User not found');
        return res.status(400).json({ error: 'Invalid email or password' });
      }
  
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        console.error('Password is invalid');
        return res.status(400).json({ error: 'Invalid email or password' });
      }
  
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      console.log('Generated Token:', token);
  
      res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
      console.error('Login Error:', error.message); // Log the error message
      res.status(500).json({ error: 'Internal server error' });
    }
  };
  

exports.logout = (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
};
