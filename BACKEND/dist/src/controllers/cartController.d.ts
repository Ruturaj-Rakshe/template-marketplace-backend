import { Request, Response } from "express";
declare class CartController {
    getCart(req: Request, res: Response): Promise<void>;
    addToCart(req: Request, res: Response): Promise<void>;
    updateCart(req: Request, res: Response): Promise<void>;
    removeFromCart(req: Request, res: Response): Promise<void>;
    clearCart(req: Request, res: Response): Promise<void>;
}
declare const _default: CartController;
export default _default;
//# sourceMappingURL=cartController.d.ts.map