import { Request, Response, NextFunction } from "express";
import * as jwt from "jsonwebtoken";

class AuthMiddleware {
    static authenticateToken(req: Request, res: Response, next: NextFunction): void {
        const token = req.cookies.token_name;

        if (!token) {
            res.status(401).json({ message: "Access Denied: No Token Provided" });
            return;
        }

        try {
            const secret = process.env.JWT_SECRET;
            if (!secret) {
                res.status(500).json({ message: "Server configuration error" });
                return;
            }
            const decodedToken = jwt.verify(token, secret) as jwt.JwtPayload as { userId: string; email: string; gender: string };
            req.user = {
                id: decodedToken.userId,
                email: decodedToken.email,
                gender: decodedToken.gender
            };
            next();
        } catch (error) {
            res.status(401).json({ message: "Invalid Token" });
        }
    }
}


export default AuthMiddleware;