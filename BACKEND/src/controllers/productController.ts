import { prisma } from "../lib/prisma";
import { Request, Response } from "express";


class ProductController {
    public async getAllProducts(req: Request, res: Response): Promise<void> {
        try {
            const templates = await prisma.template.findMany({
                select: {
                    templateName: true,
                    templatePrice: true,
                    templateAvailability: true
                }
            })
            res.status(200).json({ message: "Templates retrieved successfully", templates });
        } catch (error) {
            res.status(500).json({ message: "Error occured while retrieving templates", error });
        }
    }

    public async getProductById(req: Request, res: Response): Promise<void> {
        try {
            const {id} = req.params as {id: string};
            const template = await prisma.template.findUnique({
                where: {id}
            })
            if(!template){
                res.status(404).json({message: "Template not found"});
            }
            res.status(200).json({ message: "Template retrieved successfully", template });
        } catch (error) {
            res.status(500).json({ message: "Error occured while retrieving this template", error });      
        }
    }
}

export default new ProductController();