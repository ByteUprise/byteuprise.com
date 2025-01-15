import connectDB from '../../../config/db'; // Import MongoDB connection function
import cookie from 'cookie';  // Import cookie library

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      // Clear the JWT token from the cookie
      res.setHeader('Set-Cookie', cookie.serialize('token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict',
        maxAge: -1,  // Expire the cookie immediately
        path: '/',  // Path for which the cookie is valid
      }));

      return res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
      console.error('Error during logout:', error);
      return res.status(500).json({ message: 'Logout failed', error: error.message });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
