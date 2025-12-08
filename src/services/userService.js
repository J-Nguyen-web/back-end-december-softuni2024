import User from '../models/User.js'
import bcrypt from 'bcrypt'
import { generateAuthToken } from '../util/userUtil.js'


export default {
    async register(userData){

        if (userData.password !== userData.rePassword) {
            throw new Error ('Passwords don\'t match!')
        }

        const username = await User.findOne({ username: userData.username});

        if (username) {
            throw new Error ('Username is already taken!');
        }

        const userEmail = await User.findOne({ email: userData.email});

        if (userEmail) {
            throw new Error ('That email is already registered!');
        }

        const loggedUser = await User.create(userData);
        const token = generateAuthToken(loggedUser);

        return token;
    },

    async login(userData) {
        const user = await User.findOne({ email: userData.email});
        if (!user) {
            throw new Error ('You are not registered');
        }

        const isValid = await bcrypt.compare( userData.password, user.password ); 

        if (!isValid) {
            throw new Error ('Username or email don\'t match!')
        }

        const token = generateAuthToken(user);

        return token;
    }
    
}