import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
    userId?: string;
}

export const isAuthenticated = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): void => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({ statusCode: 401, message: 'User token Required' });
            return;
        }

        const token = authHeader.split(' ')[1];

        const secret = process.env.JWT_SECRET as string;

        const decoded = jwt.verify(token, secret) as { id: string };

        req.userId = decoded.id;
        console.log(req.userId)
        next();
    } catch {
        res.status(401).json({ statusCode: 401, message: 'Invalid or expired token' });
    }
};
