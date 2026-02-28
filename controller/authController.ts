import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import generateToken from '../utils/token.js';

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {

    
    try {
        const { name, email, password } = req.body;
        
        const existingUser = await User.findOne({ email });
        
        if (existingUser) {
            return next(new AppError('User already exists with this email', 400));
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({ name, email, password: hashedPassword });

        res.status(201).json({
            statusCode: 201,
            message: 'User registered successfully',
            user: { id: user._id, name: user.name, email: user.email },
        });
    } catch (error) {
        next(error);
    }
};


export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {

    try {
        const { email, password } = req.body;
       
        const user = await User.findOne({ email });
        if (!user) {
            return next(new AppError('Invalid email or password', 400));
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return next(new AppError('Invalid email or password', 400));
        }

        const token = generateToken(String(user._id));

        res.status(200).json({
            statusCode: 200,
            message: 'Login successful',
            user: { id: user._id, name: user.name, email: user.email },
            token,
        });
    } catch (error) {
        next(error);
    }
};
