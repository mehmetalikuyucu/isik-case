const jsonwebtoken = require('jsonwebtoken');
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET ;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET ;


const generateAccessToken = (payload) => {
  return jsonwebtoken.sign(payload, JWT_SECRET, { expiresIn: '1h' });
};

const generateRefreshToken = (payload) => {
  return jsonwebtoken.sign(payload, JWT_REFRESH_SECRET, { expiresIn: '7d' });
};


const verifyToken = (token) => {
  try {
    return jsonwebtoken.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
};
const verifyRefreshToken = (token) => {
    try {
        return jsonwebtoken.verify(token, JWT_REFRESH_SECRET);
    } catch (err) {
        return null;
    }
};

const refreshTokens = (refreshToken) => {
  const payload = verifyRefreshToken(refreshToken);
  if (!payload) {
    return null;
  }
  const newAccessToken = generateAccessToken({ id: payload.id });
  const newRefreshToken = generateRefreshToken({ id: payload.id });
  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
};

module.exports = {
    generateAccessToken,
    generateRefreshToken,   
    verifyToken,
    verifyRefreshToken,
    refreshTokens
};