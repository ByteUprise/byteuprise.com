import jwt from 'jsonwebtoken';

export const verifyToken = (token: string) => {
  try {
    // Verifying the JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY as string);
    return decoded;  // This will contain the decoded payload (e.g., clientId)
  } catch (error) {
    return null;  // Return null if the token is invalid or expired
  }
};
