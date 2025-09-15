const express = require('express');
const router = express.Router();
const { auth, permit } = require('../middleware/auth');
const { dashboard } = require('../controllers/admin');

router.get('/dashboard', auth, permit('admin'), dashboard);

module.exports = router;
