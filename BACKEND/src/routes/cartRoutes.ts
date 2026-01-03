import * as express from 'express';
import cartController from '../controllers/cartController';
import AuthMiddleware from '../middlewares/authMiddleware';


class CartRoutes {
    router = express.Router();

    constructor() {
        this.init();
    }

    private init() {
        this.router.get('/get-cart', AuthMiddleware.authenticateToken ,cartController.getCart)
        this.router.post('/add-to-cart', AuthMiddleware.authenticateToken, cartController.addToCart)
        this.router.put('/update-cart/:cartItemId', AuthMiddleware.authenticateToken, cartController.updateCart)
        this.router.delete('/remove-from-cart/:cartItemId', AuthMiddleware.authenticateToken, cartController.removeFromCart)
        this.router.delete('/clear-cart/:cartId', AuthMiddleware.authenticateToken, cartController.clearCart)
    }

}


export default new CartRoutes().router;