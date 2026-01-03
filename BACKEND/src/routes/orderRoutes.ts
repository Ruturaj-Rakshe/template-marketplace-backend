import * as express from 'express';
import AuthMiddleware from '../middlewares/authMiddleware';
import orderController from '../controllers/orderController';


class OrderRoutes {
    router = express.Router();

    constructor() {
        this.init();
    }

    private init() {
        //this is to create an order, basically a checkout process
        this.router.post('/create-order', AuthMiddleware.authenticateToken, orderController.createOrder)
        //this is to get order details by order id
        this.router.get('/get-order/:orderId', AuthMiddleware.authenticateToken, orderController.getOrderById)
        //this is to get all orders for a user
        this.router.get('/get-user-orders/:userId', AuthMiddleware.authenticateToken, orderController.getAllOrdersOfCurrentUser)
        //cancel an order
        this.router.put('/cancel-order/:orderId', AuthMiddleware.authenticateToken, orderController.cancelOrder)
    }

}


export default new OrderRoutes().router;