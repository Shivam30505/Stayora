const User = require('../models/users.js');


module.exports.renderSignUpForm = (req, res) => {
    res.render('users/signup.ejs');
};

module.exports.signUp = async (req, res) => {

    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password); //this will hash and salt the password and save the user to the database
        console.log(registeredUser);
        req.login(registeredUser, (err) => { //this will log in the user after signing up. login is a passport method that takes a user object and a callback function
            if (err) {
                return next(err);
            }
            req.flash('success', 'Successfully signed up!'); //this will show a flash message on the next page
            res.redirect('/listings');
        })

    } catch (e) {
        req.flash('error', e.message);
        res.redirect('/signup');
    }
};

module.exports.renderLoginForm = (req, res) => {
    res.render('users/login.ejs');
};

module.exports.login = async (req, res) => { //if authentication succeeds, redirect to listings page or not then show error message
    req.flash('success', 'Successfully logged in!');
    const redirectUrl = res.locals.redirectUrl || '/listings'; //if there is a redirect url in the session, redirect to that url, otherwise redirect to listings page
    res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => { //logout is the callback function that is called after the user is logged out
        if (err) {
            return next(err);
        }
        req.flash('success', 'Successfully logged out!');
        res.redirect('/listings');
    });
};