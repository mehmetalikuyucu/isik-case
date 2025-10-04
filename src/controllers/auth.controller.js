const authService = require('../services/auth.service');
const ERROR_MESSAGES = require('../utils/errors');

class AuthController {
    async register(req, res) {
        try {
            const {  email, password, firstName, lastName, birthdate, gender } = req.body;


            if ( !email || !password) {
                return res.status(400).json({ 
                    error: 'Email and password are required' 
                });
            }


            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return res.status(400).json({ 
                    error: 'Invalid email format' 
                });
            }


            if (password.length < 6) {
                return res.status(400).json({ 
                    error: 'Password must be at least 6 characters long' 
                });
            }

            const result = await authService.register({
                email,
                password,
                firstName,
                lastName,
                birthdate,
                gender
            });

            const cookieOptions = {
                httpOnly: true,
                secure: true,
                sameSite: 'strict',
                path: '/'
            };

            res.cookie('accessToken', result.accessToken, {
                maxAge: 15 * 60 * 1000 
            });

            res.cookie('refreshToken', result.refreshToken, {
                ...cookieOptions,
                maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
            });

            res.status(201).json({
                message: 'User registered successfully',
                user: result.user,
                accessToken: result.accessToken,
                refreshToken: result.refreshToken
            });
        } catch (error) {
            if (error.message === 'User already exists with this email or ID') {
                return res.status(409).json({ error: error.message });
            }
            console.error(error);
            res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ 
                    error: 'Email and password are required' 
                });
            }

            const result = await authService.login(email, password);

            const cookieOptions = {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/'
            };

            res.cookie('accessToken', result.accessToken, {
                ...cookieOptions,
                maxAge: 15 * 60 * 1000 // 15 minutes
            });

            res.cookie('refreshToken', result.refreshToken, {
                ...cookieOptions,
                maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
            });

            res.status(200).json({
                message: 'Login successful',
                user: result.user,
                accessToken: result.accessToken,
                refreshToken: result.refreshToken
            });
        } catch (error) {
            if (error.message === 'Invalid credentials') {
                return res.status(401).json({ error: 'Invalid email or password' });
            }
            console.error(error);
            res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
        }
    }

    async refreshToken(req, res) {
        try {
            let { refreshToken } = req.body;
            

            if (!refreshToken) {
                refreshToken = req.cookies.refreshToken;
            }

            if (!refreshToken) {
                return res.status(400).json({ 
                    error: 'Refresh token is required' 
                });
            }

            const result = await authService.refreshToken(refreshToken);


            res.cookie('accessToken', result.accessToken, {
                maxAge: 15 * 60 * 1000 // 15 minutes
            });

            res.status(200).json(result);
        } catch (error) {
            if (error.message === 'Invalid refresh token' || error.message === 'User not found') {
                return res.status(401).json({ error: 'Invalid refresh token' });
            }
            res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
        }
    }

    async getProfile(req, res) {
        try {
            const userId = req.user.id;
            const user = await authService.getUserFromToken(userId);

            res.status(200).json({
                user
            });
        } catch (error) {
            if (error.message === 'User not found') {
                return res.status(404).json({ error: 'User not found' });
            }
            res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
        }
    }

    async logout(req, res) {
        try {
            // Clear cookies
            res.clearCookie('accessToken', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/'
            });

            res.clearCookie('refreshToken', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                path: '/'
            });

            res.status(200).json({
                message: 'Logout successful'
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
        }
    }

}

module.exports = new AuthController();