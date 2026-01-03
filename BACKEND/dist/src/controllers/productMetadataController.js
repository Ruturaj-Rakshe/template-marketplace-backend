"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../lib/prisma");
class ProductMetadataController {
    async getProductMetadata(req, res) {
        try {
            const { templateId } = req.params;
            const templateMetadata = await prisma_1.prisma.templateMetadata.findUnique({
                where: { templateId: templateId },
                include: {
                    template: {
                        select: {
                            templateName: true,
                            templatePrice: true,
                            templateAvailability: true,
                        },
                    },
                },
            });
            if (!templateMetadata) {
                res.status(404).json({ message: "Template details not found" });
                return;
            }
            res.status(200).json({
                message: "Template details fetched successfully",
                templateMetadata,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Error occured while fetching template details", error });
        }
    }
}
exports.default = new ProductMetadataController();
//# sourceMappingURL=productMetadataController.js.map