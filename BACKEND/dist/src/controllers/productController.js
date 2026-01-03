"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../lib/prisma");
class ProductController {
    async getAllProducts(req, res) {
        try {
            const templates = await prisma_1.prisma.template.findMany({
                select: {
                    templateName: true,
                    templatePrice: true,
                    templateAvailability: true
                }
            });
            res.status(200).json({ message: "Templates retrieved successfully", templates });
        }
        catch (error) {
            res.status(500).json({ message: "Error occured while retrieving templates", error });
        }
    }
    async getProductById(req, res) {
        try {
            const { id } = req.params;
            const template = await prisma_1.prisma.template.findUnique({
                where: { id }
            });
            if (!template) {
                res.status(404).json({ message: "Template not found" });
            }
            res.status(200).json({ message: "Template retrieved successfully", template });
        }
        catch (error) {
            res.status(500).json({ message: "Error occured while retrieving this template", error });
        }
    }
}
exports.default = new ProductController();
//# sourceMappingURL=productController.js.map