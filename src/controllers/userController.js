import { Router } from 'express'
import userService from '../services/userService.js';
import { isGuest, isLogged } from '../middlewere/guards.js';
import { getErrorMessage } from '../util/errorsUtil.js';

const userController = Router();

userController.get('/register', isGuest, (req, res) => {
    res.render('user/register',{title: 'Registration page'});
});

userController.post('/register', isGuest, async (req, res) => {
    const userData = req.body;

    try {
        const token = await userService.register(userData);

        res.cookie('auth', token)
        
        res.redirect('/');
    } catch (err) {
        res.render('user/register',{title: 'Registration page', error: getErrorMessage(err), userData});        
    }

    
});

userController.get('/login', isGuest, (req, res) => {
    res.render('user/login',{title: 'Login page'});
});

userController.post('/login', async (req, res) => {
    const userData = req.body;

    try {
        const token = await userService.login(userData);

        res.cookie('auth', token)
        
        res.redirect('/')

    } catch (err) {
        res.render('user/login',{title: 'Login page', error: getErrorMessage(err), userData});        
    }
});

userController.get('/logout', isLogged,  (req, res) => {
    res.clearCookie('auth');

    res.redirect('/')
})

export default userController;