
const express = require('express');
const router = express.Router();
const instagramController = require('../controllers/instagramController');

router.get('/', instagramController.getLatestMedia);
router.get('/meta', instagramController.getMeta);
router.get('/refresh', instagramController.refreshToken);

module.exports = router;
