import bcrypt from 'bcrypt';
import User from '../../../models/User';  // Import the User model
import connectDB from '../../../config/db';  // Import MongoDB connection function

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    try {
      await connectDB();  // Connect to MongoDB

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create the new user
      const newUser = new User({
        name,
        email,
        password: hashedPassword,
      });

      await newUser.save();
      return res.status(201).json({ message: 'User created successfully' });

    } catch (error) {
      return res.status(500).json({ message: 'Error creating user', error: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}

