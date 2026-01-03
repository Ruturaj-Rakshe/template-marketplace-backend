import * as express from 'express';
import productMetadataController from '../controllers/productMetadataController';
import AuthMiddleware from '../middlewares/authMiddleware';


class TemplateMetadataRoutes {
    router = express.Router();

    constructor() {
        this.init();
    }

    private init() {
        
        this.router.get('/get-template-metadata/:templateId', AuthMiddleware.authenticateToken ,productMetadataController.getProductMetadata);
        
    }

}


export default new TemplateMetadataRoutes().router;