const { verifyToken } = require('../config/jwt');
const userService = require('../services/user.service');

const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        let token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
        
        if (!token) {
            token = req.cookies.accessToken;
        }

        if (!token) {
            return res.status(401).json({ 
                error: 'Access token is required' 
            });
        }

        const decoded = verifyToken(token);
        if (!decoded) {
            return res.status(403).json({ 
                error: 'Invalid or expired token' 
            });
        }

        const user = await userService.getUserById(decoded.id);
        if (!user) {
            return res.status(403).json({ 
                error: 'User not found' 
            });
        }

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(500).json({ 
            error: 'Token verification failed' 
        });
    }
};

const optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        let token = authHeader && authHeader.split(' ')[1];
        
        if (!token) {
            token = req.cookies.accessToken;
        }

        if (token) {
            const decoded = verifyToken(token);
            if (decoded) {
                const user = await userService.getUserById(decoded.id);
                if (user) {
                    req.user = decoded;
                }
            }
        }
        
        next();
    } catch (error) {
        next();
    }
};

module.exports = {
    authenticateToken,
    optionalAuth
};