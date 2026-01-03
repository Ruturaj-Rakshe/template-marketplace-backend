"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = require("../lib/prisma");
class orderController {
    async createOrder(req, res) {
        try {
            const userId = req.user?.id;
            const { paymentId, paymentRef } = req.body;
            if (!userId) {
                res.status(400).json({ message: "User not authenticated" });
                return;
            }
            const getAllCartItems = await prisma_1.prisma.cart.findUnique({
                //here my friend used userId instead of cartId,
                //But I am using cartId, but should I use cartId or userId here
                //I think cartId makes more sense
                // but you tell me if I am wrong
                where: { userId },
                include: {
                    items: {
                        include: {
                            template: {
                                include: {
                                    metadata: true,
                                },
                            },
                        },
                    },
                },
            });
            if (!getAllCartItems || getAllCartItems.items.length === 0) {
                res.status(400).json({ message: "Cart is empty" });
                return;
            }
            const total = getAllCartItems.items.reduce((acc, item) => acc + Number(item.template.templatePrice) * item.quantity, 0);
            const createNewOrder = await prisma_1.prisma.$transaction(async (tx) => {
                const newOrder = await tx.order.create({
                    data: {
                        userId,
                        totalPrice: total,
                        status: "COMPLETED",
                        paymentId,
                        paymentRef,
                    },
                });
                await tx.orderItem.createMany({
                    data: getAllCartItems.items.map((item) => ({
                        orderId: newOrder.id,
                        templateId: item.templateId,
                        price: item.template.templatePrice,
                        quantity: item.quantity,
                    })),
                });
                await tx.cartItem.deleteMany({
                    where: { cartId: getAllCartItems.id },
                });
                return newOrder;
            });
            res.status(201).json({
                message: "Order created successfully",
                orderId: createNewOrder.id,
                total,
            });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "Error occured while creating order", error });
        }
    }
    async getAllOrdersOfCurrentUser(req, res) {
        try {
            const userId = req.user?.id;
            if (!userId) {
                res.status(400).json({ message: "User not authenticated" });
                return;
            }
            const orders = await prisma_1.prisma.order.findMany({
                where: { userId },
                include: {
                    items: {
                        select: {
                            id: true,
                            templateId: true,
                            quantity: true,
                            template: {
                                select: {
                                    templateName: true,
                                    templatePrice: true,
                                    templateAvailability: true,
                                },
                            },
                            price: true,
                        },
                    },
                },
            });
            res.status(200).json({ message: "Orders fetched successfully", orders });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "Error occured while fetching orders", error });
        }
    }
    async getOrderById(req, res) {
        try {
            const { orderId } = req.params;
            const userId = req.user?.id;
            if (!userId) {
                res.status(400).json({ message: "User not authenticated" });
                return;
            }
            const order = await prisma_1.prisma.order.findFirst({
                where: { id: orderId, userId },
                include: {
                    items: {
                        select: {
                            id: true,
                            templateId: true,
                            quantity: true,
                            template: {
                                select: {
                                    templateName: true,
                                    templatePrice: true,
                                    templateAvailability: true,
                                },
                            },
                        },
                    },
                },
            });
            if (!order) {
                res.status(404).json({ message: "Order not found" });
                return;
            }
            res.status(200).json({ message: "Order fetched successfully", order });
        }
        catch (error) {
            res
                .status(500)
                .json({ message: "Error occured while fetching order", error });
        }
    }
    async cancelOrder(req, res) {
        try {
            const userId = req.user?.id;
            const { orderId } = req.params;
            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }
            if (!orderId) {
                res.status(400).json({ message: "Order ID is required" });
                return;
            }
            const order = await prisma_1.prisma.order.findUnique({
                where: { id: orderId },
            });
            if (!order) {
                res.status(404).json({ message: "Order not found" });
                return;
            }
            if (order.userId !== userId) {
                res.status(403).json({ message: "Access denied" });
                return;
            }
            if (order.status === "COMPLETED") {
                res.status(400).json({ message: "Cannot cancel completed order" });
                return;
            }
            if (order.status === "CANCELLED") {
                res.status(400).json({ message: "Order already cancelled" });
                return;
            }
            const updatedOrder = await prisma_1.prisma.order.update({
                where: { id: orderId },
                data: { status: "CANCELLED" },
            });
            res.status(200).json({
                message: "Order cancelled successfully",
                order: {
                    id: updatedOrder.id,
                    status: updatedOrder.status,
                },
            });
        }
        catch (error) {
            console.error("Error cancelling order:", error);
            res.status(500).json({ message: "An error occurred" });
        }
    }
}
exports.default = new orderController();
//# sourceMappingURL=orderController.js.map