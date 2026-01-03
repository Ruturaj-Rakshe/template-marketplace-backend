"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const productController_1 = require("../controllers/productController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
class TemplateRoutes {
    constructor() {
        this.router = express.Router();
        this.init();
    }
    init() {
        //Admin route --> this.router.post('/create-template', middleware, controller)
        //Admin route --> this.router.put('/update-template/:id', middleware, controller)
        //Admin route --> this.router.delete('/delete-template/:id', middleware, controller)
        this.router.get('/get-all-templates', authMiddleware_1.default.authenticateToken, productController_1.default.getAllProducts);
        this.router.get('/get-template/:id', authMiddleware_1.default.authenticateToken, productController_1.default.getProductById);
    }
}
exports.default = new TemplateRoutes().router;
//# sourceMappingURL=templateRoutes.js.map