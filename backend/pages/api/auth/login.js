import bcrypt from 'bcrypt';
import User from '../../../models/User';  // Import the User model
import connectDB from '../../../config/db';  // Import MongoDB connection function
import jwt from 'jsonwebtoken';  // Import JWT for creating tokens

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { email, password } = req.body; // Updated from 'name' to 'email'

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Connect to the database
    await connectDB();

    try {
      // Find the user by email (not name)
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Compare the entered password with the stored hashed password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Generate JWT token upon successful login
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
        expiresIn: '1h', // Token expires in 1 hour
      });

      // Set the token as a cookie (optional)
      res.setHeader('Set-Cookie', `token=${token}; HttpOnly; Path=/; Max-Age=3600`);

      return res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
      console.error('Error during login:', error);
      return res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
