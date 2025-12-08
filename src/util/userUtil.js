import jsonwebtoken from 'jsonwebtoken'

import { jwbSecret } from '../config/index.js'

export function generateAuthToken(user) {
    const payload =  {
            id: user._id,
            email: user.email,
        };
        
        const token = jsonwebtoken.sign(payload, jwbSecret, { expiresIn: '2h' });

        return token;
}