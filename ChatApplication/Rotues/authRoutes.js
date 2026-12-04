const express = require('express');
const { signup, login, authMe, updateProfile } = require('../controllers/authController');
const router = express.Router();

router.post('/signup', signup);
router.post('/login',login);
router.get('/me', authMe)
router.put('/update-profile/:id', updateProfile);

module.exports = router