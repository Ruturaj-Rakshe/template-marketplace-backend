import { Request, Response } from "express";
declare class orderController {
    createOrder(req: Request, res: Response): Promise<void>;
    getAllOrdersOfCurrentUser(req: Request, res: Response): Promise<void>;
    getOrderById(req: Request, res: Response): Promise<void>;
    cancelOrder(req: Request, res: Response): Promise<void>;
}
declare const _default: orderController;
export default _default;
//# sourceMappingURL=orderController.d.ts.map