const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { getMe, updatePassword, getAll } = require('../controllers/users');

router.get('/me', auth, getMe);
router.put('/password', auth, updatePassword);
router.get('/', auth, getAll);

module.exports = router;
