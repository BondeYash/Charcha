import jwt from 'jsonwebtoken';

export const generateToken = (userId, res) => {
  // Generate JWT token
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });

  
  res.cookie('token', token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    httpOnly: true, // Prevents access via JavaScript
    sameSite: 'strict', // CSRF protection
    secure: process.env.NODE_ENV !== "development", // Use HTTPS in production
  });

  return token;
};
