"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const orderController_1 = require("../controllers/orderController");
class OrderRoutes {
    constructor() {
        this.router = express.Router();
        this.init();
    }
    init() {
        //this is to create an order, basically a checkout process
        this.router.post('/create-order', authMiddleware_1.default.authenticateToken, orderController_1.default.createOrder);
        //this is to get order details by order id
        this.router.get('/get-order/:orderId', authMiddleware_1.default.authenticateToken, orderController_1.default.getOrderById);
        //this is to get all orders for a user
        this.router.get('/get-user-orders/:userId', authMiddleware_1.default.authenticateToken, orderController_1.default.getAllOrdersOfCurrentUser);
        //cancel an order
        this.router.put('/cancel-order/:orderId', authMiddleware_1.default.authenticateToken, orderController_1.default.cancelOrder);
    }
}
exports.default = new OrderRoutes().router;
//# sourceMappingURL=orderRoutes.js.map