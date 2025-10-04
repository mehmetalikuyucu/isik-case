const bcrypt = require('bcryptjs');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../config/jwt');
const userService = require('./user.service');

class AuthService {
    async register(userData) {
        const {  email, password, firstName, lastName, birthdate, gender } = userData;

        const existingUser = await userService.getUserByEmail(email);

        if (existingUser) {
            throw new Error('User already exists with this email or ID');
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const user = await userService.createUser({
            email,
            password: hashedPassword,
            firstName,
            lastName,
            birthdate,
            gender
        });

        const payload = { id: user.id, email: user.email };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        const { password: _, ...userWithoutPassword } = user.toJSON();
        return {
            user: userWithoutPassword,
            accessToken,
            refreshToken
        };
    }

    async login(email, password) {
        const user = await userService.getUserByEmail(email);
        if (!user) {
            throw new Error('Invalid credentials');
        }
        console.log('User found:', user, password);
        const isPasswordValid = await bcrypt.compare(password, user.password);
            console.log('Password valid:', isPasswordValid);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials');
        }

        const payload = { id: user.id, email: user.email };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);
        const { password: _, ...userWithoutPassword } = user.toJSON();
        return {
            user: userWithoutPassword,
            accessToken,
            refreshToken
        };
    }

    async refreshToken(refreshToken) {
        const decoded = verifyRefreshToken(refreshToken);
        if (!decoded) {
            throw new Error('Invalid refresh token');
        }

        const user = await userService.getUserById(decoded.id);
        if (!user) {
            throw new Error('User not found');
        }

        const payload = { id: user.id, email: user.email };
        const newAccessToken = generateAccessToken(payload);

        return { accessToken: newAccessToken };
    }

    async getUserFromToken(userId) {
        const user = await userService.getUserWithoutPassword(userId);
        if (!user) {
            throw new Error('User not found');
        }

        return user.toJSON();
    }
}

module.exports = new AuthService();