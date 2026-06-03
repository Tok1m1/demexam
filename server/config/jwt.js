const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'korochki-demexam-secret';
const MAX_AGE_MS = 4 * 60 * 60 * 1000;

function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '4h' });
}

function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

const cookieOptions = {
  httpOnly: true,
  maxAge: MAX_AGE_MS,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
};

module.exports = { signToken, verifyToken, cookieOptions, SECRET };
