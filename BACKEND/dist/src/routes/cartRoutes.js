"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const cartController_1 = require("../controllers/cartController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
class CartRoutes {
    constructor() {
        this.router = express.Router();
        this.init();
    }
    init() {
        this.router.get('/get-cart', authMiddleware_1.default.authenticateToken, cartController_1.default.getCart);
        this.router.post('/add-to-cart', authMiddleware_1.default.authenticateToken, cartController_1.default.addToCart);
        this.router.put('/update-cart/:cartItemId', authMiddleware_1.default.authenticateToken, cartController_1.default.updateCart);
        this.router.delete('/remove-from-cart/:cartItemId', authMiddleware_1.default.authenticateToken, cartController_1.default.removeFromCart);
        this.router.delete('/clear-cart/:cartId', authMiddleware_1.default.authenticateToken, cartController_1.default.clearCart);
    }
}
exports.default = new CartRoutes().router;
//# sourceMappingURL=cartRoutes.js.map