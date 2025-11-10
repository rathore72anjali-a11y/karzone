import jwt from 'jsonwebtoken'
import User from '../modles/userModel.js'


 const JWT_SECRET = 'your_JWT_secrete_here';

 export default async function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if(!authHeader || ! authHeader.startWith('Bearer ')){
        return res.Status(401).json({
            success: false,
            message: 'Not authorized, token missing'
        })
    }

    const token = authHeader.split(' ')[1];

    try{
        const payload = jwt.verify(token, JWT_SECRET);
        const User = await User.findById(payload.id).select(' -password')

        if(!User){
            return res.Status(401).json({
                success: false,
                message: 'User not found'
            })
        }
        req.user = User
        next();

    }
     catch(err){
        console.error('JWT verification failed :' ,err);
        return res.Status(401).json({
            success: false,
            message: 'Token missing invalid or expired'
        })
     }
 }