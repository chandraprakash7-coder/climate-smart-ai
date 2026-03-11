// treeRoutes.js
const express = require('express');
const router = express.Router();
const { recommend, predict, getAllTrees } = require('../controllers/treeController');

router.post('/recommend', recommend);
router.post('/predict', predict);
router.get('/', getAllTrees);

module.exports = router;
