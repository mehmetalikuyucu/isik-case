const User = require('../models/user.model');
const { Op } = require('sequelize');

async function getAllUsers() {
    return await User.findAll({
        where: { parentId: null },
        include: [{
            model: User,
            as: 'children',
            attributes: { exclude: ['password'] },
            include: [{
                model: User,
                as: 'children',
                attributes: { exclude: ['password'] }
            }]
        }],
        attributes: { exclude: ['password'] }
    });
}

async function getUserById(id) {
    return await User.findByPk(id, {
        include: [{
            model: User,
            as: 'children',
            attributes: { exclude: ['password'] },
            include: [{
                model: User,
                as: 'children',
                attributes: { exclude: ['password'] }
            }]
        }, {
            model: User,
            as: 'parent',
            attributes: { exclude: ['password'] }
        }],
        attributes: { exclude: ['password'] }
    });
}

async function createUser(data) {
    const userData = { ...data };
    
    
    if (userData.parentId) {
        const parent = await User.findByPk(userData.parentId);
        if (!parent) {
            throw new Error('Parent user not found');
        }
    }
    
    return await User.create(userData);
}

async function updateUser(id, data) {
    const user = await User.findByPk(id);
    if (user) {

        if (data.parentId && data.parentId !== user.parentId) {
            const parent = await User.findByPk(data.parentId);
            if (!parent) {
                throw new Error('Parent user not found');
            }
            
            if (data.parentId === id) {
                throw new Error('User cannot be their own parent');
            }
        }
        
        return await user.update(data);
    }
    throw new Error('User not found');
}

async function deleteUser(id) {
    const user = await User.findByPk(id, {
        include: [{
            model: User,
            as: 'children'
        }]
    });
    
    if (user) {
        if (user.children && user.children.length > 0) {
            await User.update(
                { parentId: null },
                { where: { parentId: id } }
            );
        }
        
        await user.destroy();
        return true;
    }
    throw new Error('User not found');
}

async function getUserByEmail(email) {
    return await User.findOne({ 
        where: { email },
        include: [{
            model: User,
            as: 'children',
            attributes: { exclude: ['password'] }
        }],
    });
}

async function getUserWithoutPassword(userId) {
    const user = await User.findByPk(userId, {
        include: [{
            model: User,
            as: 'children',
            attributes: { exclude: ['password'] }
        }],
        attributes: { exclude: ['password'] }
    });
    return user;
}

async function getUsersByParentId(parentId) {
    return await User.findAll({
        where: { parentId },
        attributes: { exclude: ['password'] }
    });
}

async function getRootUsers() {
    return await User.findAll({
        where: { parentId: null },
        include: [{
            model: User,
            as: 'children',
            attributes: { exclude: ['password'] },
            include: [{
                model: User,
                as: 'children',
                attributes: { exclude: ['password'] }
            }]
        }],
        attributes: { exclude: ['password'] }
    });
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUserByEmail,
    getUserWithoutPassword,
    getUsersByParentId,
    getRootUsers
};