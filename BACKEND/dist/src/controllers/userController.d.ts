import { Request, Response } from "express";
declare class UserController {
    SignupUser(req: Request, res: Response): Promise<void>;
    LoginUser(req: Request, res: Response): Promise<void>;
    LogoutUser(req: Request, res: Response): Promise<void>;
}
declare const _default: UserController;
export default _default;
//# sourceMappingURL=userController.d.ts.map