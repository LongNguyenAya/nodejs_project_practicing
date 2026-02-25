const express = require('express');
const router = express.Router();

const meController = require('../app/controllers/MeController');

router.get('/stored/myproducts', meController.products);


module.exports = router;
