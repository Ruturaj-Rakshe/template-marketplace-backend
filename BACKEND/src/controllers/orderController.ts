//this is to create an order, basically a checkout process
//this.router.post('/create-order', AuthMiddleware.authenticateToken, )
//this is to get order details by order id
//this.router.get('/get-order/:orderId', AuthMiddleware.authenticateToken, )
//this is to get all orders for a user
//this.router.get('/get-user-orders/:userId', AuthMiddleware.authenticateToken, )
//this is to cancel an order
//this.router.put('/cancel-order/:orderId', AuthMiddleware.authenticateToken, )
import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

class orderController {
  async createOrder(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      const { paymentId, paymentRef } = req.body;

      if (!userId) {
        res.status(400).json({ message: "User not authenticated" });
        return;
      }

      const getAllCartItems = await prisma.cart.findUnique({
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

      const total = getAllCartItems.items.reduce(
        (acc: number, item: any) =>
          acc + Number(item.template.templatePrice) * item.quantity,
        0
      );

      const createNewOrder = await prisma.$transaction(async (tx: any) => {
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
          data: getAllCartItems.items.map(
            (item: (typeof getAllCartItems.items)[number]) => ({
              orderId: newOrder.id,
              templateId: item.templateId,
              price: item.template.templatePrice,
              quantity: item.quantity,
            })
          ),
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
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error occured while creating order", error });
    }
  }

  async getAllOrdersOfCurrentUser(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        res.status(400).json({ message: "User not authenticated" });
        return;
      }
      const orders = await prisma.order.findMany({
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
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error occured while fetching orders", error });
    }
  }

  async getOrderById(req: Request, res: Response): Promise<void> {
    try {
      const { orderId } = req.params as { orderId: string };
      const userId = req.user?.id;
      if (!userId) {
        res.status(400).json({ message: "User not authenticated" });
        return;
      }
      const order = await prisma.order.findFirst({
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
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error occured while fetching order", error });
    }
  }

  async cancelOrder(req: Request, res: Response): Promise<void> {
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
      const order = await prisma.order.findUnique({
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

      const updatedOrder = await prisma.order.update({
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
    } catch (error: any) {
      console.error("Error cancelling order:", error);
      res.status(500).json({ message: "An error occurred" });
    }
  }
}

export default new orderController();
