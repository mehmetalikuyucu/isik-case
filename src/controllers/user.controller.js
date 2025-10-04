const ERROR_MESSAGES = require('../utils/errors');
const userService = require('../services/user.service');

async function getAllUsers(req, res) {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
    }
    
  }

  async function getUserById(req, res) {
   try {
       const user = await userService.getUserById(req.params.id);
       if (!user) {
           return res.status(404).json({ error: ERROR_MESSAGES.USER_NOT_FOUND });
       }
       res.status(200).json(user);
   } catch (error) {
       res.status(500).json({ error: error });
   }
  }

  async function createUser(req, res) {
   try {
       const user = await userService.createUser(req.body);
       res.status(201).json(user);
   } catch (error) {
       res.status(500).json({ error: error});
   }
  }

  async function updateUser(req, res) {
   try {
       const user = await userService.updateUser(req.params.id, req.body);
       if (!user) {
           return res.status(404).json({ error: ERROR_MESSAGES.USER_NOT_FOUND });
       }
       res.status(200).json(user);
   } catch (error) {
       res.status(500).json({ error: error });
   }
  }

  async function deleteUser(req, res) {
   try {
       const user = await userService.deleteUser(req.params.id);
       if (!user) {
           return res.status(404).json({ error: ERROR_MESSAGES.USER_NOT_FOUND });
       }
       res.status(204).send();
   } catch (error) {
       res.status(500).json({ error: error });
   }
  }

  async function getUsersByParentId(req, res) {
   try {
       const users = await userService.getUsersByParentId(req.params.parentId);
       res.status(200).json(users);
   } catch (error) {
       res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
   }
  }

  async function getRootUsers(req, res) {
   try {
       const users = await userService.getRootUsers();
       res.status(200).json(users);
   } catch (error) {
       res.status(500).json({ error: ERROR_MESSAGES.SERVER_ERROR });
   }
  }


module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUsersByParentId,
    getRootUsers
};