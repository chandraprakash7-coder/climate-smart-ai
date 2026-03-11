// carbonRoutes.js
const express = require('express');
const router = express.Router();
const { calculate, addTree, getTrees, getImpact, getAnalytics, getClimateRisk } = require('../controllers/carbonController');

router.post('/calculate', calculate);
router.post('/tree', addTree);
router.get('/trees', getTrees);
router.get('/impact', getImpact);
router.get('/analytics', getAnalytics);
router.get('/climate-risk', getClimateRisk);

module.exports = router;
