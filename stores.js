const express = require('express');
const router = express.Router();
const { auth, permit } = require('../middleware/auth');
const { createStore, listStores } = require('../controllers/stores');

router.post('/', auth, permit('admin'), createStore);
router.get('/', auth, listStores);

module.exports = router;
