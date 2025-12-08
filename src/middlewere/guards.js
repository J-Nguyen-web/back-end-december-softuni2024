import jsonwebtoken from 'jsonwebtoken'
import { jwbSecret } from '../config/index.js';

export function auth(req, res, next) {

    const token = req.cookies['auth'];

    if (!token) {
        return next();
    }

    try {
        
        const user = jsonwebtoken.verify(token, jwbSecret);
        
        req.user = user;
        req.isLogged = true;
        // достъпват се без res.locals. в hbs {{#if isLogged}}
        res.locals.user = user;
        res.locals.isLogged = true;

        next();

    } catch (error) {
        res.clearCookie('auth');

        res.redirect('/user/login')
    }
}

export function isLogged(req, res, next) {
    if(!req.isLogged) {
        return res.redirect('/user/login')
    }

    next();
}

export function isGuest(req, res, next) {
    if(req.isLogged) {
        return res.redirect('/')
    }
    next();
}