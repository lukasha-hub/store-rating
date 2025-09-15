const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { submitRating, getRatingsForStore } = require('../controllers/ratings');

router.post('/', auth, submitRating);
router.get('/store/:storeId', auth, getRatingsForStore);

module.exports = router;
