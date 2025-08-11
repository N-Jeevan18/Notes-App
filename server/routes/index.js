const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');
const {isAuth}  = require("../../middleware");

router.get('/', isAuth, mainController.homepage);

module.exports = router;