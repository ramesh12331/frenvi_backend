// const userController = require('../controllers/userController')

// const express = require('express')

// const router = express.Router();

// router.post('/register',userController.userRegister);

// module.exports = router;

// ************

const express = require('express');
const router = express.Router();
const { userRegister,userLogin } = require('../controllers/userController');

router.post('/register', userRegister);
router.post('/login', userLogin);

module.exports = router;
