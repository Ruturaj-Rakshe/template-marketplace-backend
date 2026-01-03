"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../lib/prisma");
class CartController {
    async getCart(req, res) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                res.status(400).json({ message: "No cart was assigned to this user" });
                return;
            }
            const cart = await prisma_1.prisma.cart.findUnique({
                where: { userId },
                include: {
                    items: {
                        select: {
                            id: true,
                            templateId: true,
                            quantity: true,
                            template: {
                                select: {
                                    id: true,
                                    templateName: true,
                                    templatePrice: true,
                                    templateAvailability: true,
                                },
                            },
                        },
                    },
                },
            });
            if (!cart) {
                res.status(404).json({ message: "Cart not found" });
                return;
            }
            const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.items.reduce((sum, item) => sum + item.template.templatePrice * item.quantity, 0);
            res.status(200).json({
                message: "Cart fetched successfully",
                cart: cart,
                summary: {
                    totalItems,
                    totalPrice,
                    itemCount: cart.items.length,
                },
            });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "An error occurred while fetching cart" });
        }
    }
    async addToCart(req, res) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                res.status(400).json({ message: "User not authenticated" });
                return;
            }
            const { templateId } = req.body;
            if (!templateId) {
                res.status(400).json({ message: "Template ID is required" });
                return;
            }
            const template = await prisma_1.prisma.template.findUnique({
                where: { id: templateId },
            });
            if (!template) {
                res.status(404).json({ message: "Template not found" });
                return;
            }
            if (template.templateAvailability !== "AVAILABLE") {
                res.status(400).json({ message: "Template is not available" });
                return;
            }
            // Get or create cart
            let cart = await prisma_1.prisma.cart.findUnique({
                where: { userId },
            });
            if (!cart) {
                cart = await prisma_1.prisma.cart.create({
                    data: { userId },
                });
            }
            // Check if item already exists in cart
            const existingCartItem = await prisma_1.prisma.cartItem.findUnique({
                where: {
                    cartId_templateId: {
                        cartId: cart.id,
                        templateId: templateId,
                    },
                },
            });
            if (existingCartItem) {
                // Update quantity
                const updatedItem = await prisma_1.prisma.cartItem.update({
                    where: { id: existingCartItem.id },
                    data: { quantity: existingCartItem.quantity + 1 },
                    include: {
                        template: {
                            select: {
                                id: true,
                                templateName: true,
                                templatePrice: true,
                            },
                        },
                    },
                });
                res.status(200).json({
                    message: "Item quantity updated in cart",
                    cartItem: updatedItem,
                });
                return;
            }
            // Create new cart item
            const newCartItem = await prisma_1.prisma.cartItem.create({
                data: {
                    cartId: cart.id,
                    templateId: templateId,
                    quantity: 1,
                },
                include: {
                    template: {
                        select: {
                            id: true,
                            templateName: true,
                            templatePrice: true,
                        },
                    },
                },
            });
            res.status(201).json({
                message: "Item added to cart successfully",
                cartItem: newCartItem,
            });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "Error occurred while adding to cart", error });
        }
    }
    async updateCart(req, res) {
        try {
            const { cartItemId } = req.params;
            if (!cartItemId) {
                res.status(400).json({ message: "Cart item ID is required" });
                return;
            }
            const existingItem = await prisma_1.prisma.cartItem.findUnique({
                where: { id: cartItemId },
            });
            if (!existingItem) {
                res.status(404).json({ message: "Cart item not found" });
                return;
            }
            const addedCartItem = await prisma_1.prisma.cartItem.update({
                where: { id: cartItemId },
                data: {
                    quantity: existingItem.quantity + 1,
                },
                include: {
                    template: {
                        select: {
                            id: true,
                            templateName: true,
                            templatePrice: true,
                        },
                    },
                },
            });
            res
                .status(200)
                .json({
                message: "Cart item updated successfully",
                cartItem: addedCartItem,
            });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "Error occured while updating cart item", error });
        }
    }
    async removeFromCart(req, res) {
        try {
            const { cartItemId } = req.params;
            if (!cartItemId) {
                res.status(400).json({ message: "Cart item ID is required" });
                return;
            }
            //Here we are checking if the cart item exists
            const existingItem = await prisma_1.prisma.cartItem.findUnique({
                where: { id: cartItemId },
            });
            if (!existingItem) {
                res.status(404).json({ message: "Cart item not found" });
                return;
            }
            await prisma_1.prisma.cartItem.delete({
                where: { id: cartItemId },
            });
            res.status(200).json({ message: "Cart item removed successfully" });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "Error occured while removing cart item", error });
        }
    }
    async clearCart(req, res) {
        try {
            const { cartId } = req.params;
            const userId = req.user?.id;
            if (!cartId) {
                res.status(400).json({ message: "Cart ID is required" });
                return;
            }
            if (!userId) {
                res.status(400).json({ message: "User not authenticated" });
                return;
            }
            const deleteCartItself = await prisma_1.prisma.cart.deleteMany({
                where: { userId },
            });
            res
                .status(200)
                .json({
                message: "Cart cleared successfully",
                deletedCart: deleteCartItself,
            });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "Error occured while clearing cart", error });
        }
    }
}
exports.default = new CartController();
//# sourceMappingURL=cartController.js.map