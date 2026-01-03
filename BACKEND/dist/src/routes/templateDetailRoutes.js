"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const productMetadataController_1 = require("../controllers/productMetadataController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
class TemplateMetadataRoutes {
    constructor() {
        this.router = express.Router();
        this.init();
    }
    init() {
        this.router.get('/get-template-metadata/:templateId', authMiddleware_1.default.authenticateToken, productMetadataController_1.default.getProductMetadata);
    }
}
exports.default = new TemplateMetadataRoutes().router;
//# sourceMappingURL=templateDetailRoutes.js.map