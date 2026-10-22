const express = require('express');
const router = express.Router({ mergeParams: true });
const User = require('../models/users.js');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware.js');
const userController = require('../controllers/users.js');
const wrapAsync = require('../utils/wrapAsync.js');
router.route('/signup')
    .get(userController.renderSignUpForm)
    .post(userController.signUp);


router.route('/login')
    .get(userController.renderLoginForm)
    .post(saveRedirectUrl,
        passport.authenticate('local', //this will authenticate the user using the local strategy
            {
                failureRedirect: '/login', //if authentication fails, redirect to login page
                failureFlash: true
            }),
        wrapAsync(userController.login)
    );

router.get('/logout', userController.logout);

module.exports = router;