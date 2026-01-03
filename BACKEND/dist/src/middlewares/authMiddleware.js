"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jwt = require("jsonwebtoken");
class AuthMiddleware {
    static authenticateToken(req, res, next) {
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
            const decodedToken = jwt.verify(token, secret);
            req.user = {
                id: decodedToken.userId,
                email: decodedToken.email,
                gender: decodedToken.gender
            };
            next();
        }
        catch (error) {
            res.status(401).json({ message: "Invalid Token" });
        }
    }
}
exports.default = AuthMiddleware;
//# sourceMappingURL=authMiddleware.js.map