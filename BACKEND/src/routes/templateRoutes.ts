import * as express from 'express';
import productController from '../controllers/productController';
import AuthMiddleware from '../middlewares/authMiddleware';


class TemplateRoutes {
    router = express.Router();

    constructor() {
        this.init();
    }

    private init() {
//Admin route --> this.router.post('/create-template', middleware, controller)
//Admin route --> this.router.put('/update-template/:id', middleware, controller)
//Admin route --> this.router.delete('/delete-template/:id', middleware, controller)

        this.router.get('/get-all-templates', AuthMiddleware.authenticateToken, productController.getAllProducts)
        this.router.get('/get-template/:id', AuthMiddleware.authenticateToken, productController.getProductById)
    }

}


export default new TemplateRoutes().router;