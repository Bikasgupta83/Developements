const express = require('express');
const { getAllUser, getSpecificUser, searchUserbyUsername } = require('../controllers/userController');
const router = express.Router();

router.get('/users', getAllUser);
router.get('/users/:id', getSpecificUser);
router.get('/user/search', searchUserbyUsername);

module.exports = router