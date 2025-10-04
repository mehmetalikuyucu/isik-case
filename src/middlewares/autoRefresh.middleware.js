const { verifyToken, verifyRefreshToken, generateAccessToken } = require('../config/jwt');
const userService = require('../services/user.service');

const autoRefreshAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];
        const refreshToken = req.headers['x-refresh-token'];

        if (!token) {
            return res.status(401).json({ 
                error: 'Access token is required' 
            });
        }

        let decoded = verifyToken(token);
        
        if (decoded) {
            const user = await userService.getUserById(decoded.id);
            if (!user) {
                return res.status(403).json({ error: 'User not found' });
            }
            req.user = decoded;
            return next();
        }


        if (!refreshToken) {
            return res.status(401).json({ 
                error: 'Access token expired and no refresh token provided' 
            });
        }

        const refreshDecoded = verifyRefreshToken(refreshToken);
        if (!refreshDecoded) {
            return res.status(403).json({ 
                error: 'Invalid refresh token' 
            });
        }

        const user = await userService.getUserById(refreshDecoded.id);
        if (!user) {
            return res.status(403).json({ error: 'User not found' });
        }

        const newPayload = { 
            id: user.id, 
            email: user.email, 
            username: user.username 
        };
        const newAccessToken = generateAccessToken(newPayload);

        res.setHeader('x-new-access-token', newAccessToken);
        
        req.user = refreshDecoded;
        next();

    } catch (error) {
        return res.status(500).json({ 
            error: 'Token verification failed' 
        });
    }
};

module.exports = {
    autoRefreshAuth
};