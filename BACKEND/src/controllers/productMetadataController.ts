import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

class ProductMetadataController {
  public async getProductMetadata(req: Request, res: Response): Promise<void> {
    try {
      const { templateId } = req.params as { templateId: string };

      const templateMetadata = await prisma.templateMetadata.findUnique({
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
    } catch (error) {
        res.status(500).json({ message: "Error occured while fetching template details", error });
    }
  }
}

export default new ProductMetadataController();
