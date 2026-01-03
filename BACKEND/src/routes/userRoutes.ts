import * as express from 'express';
import userController from '../controllers/userController';


class UserRoutes {
    router = express.Router();

    constructor() {
        this.init();
    }

    private init() {
        this.router.post('/signup', userController.SignupUser)
        this.router.post('/login', userController.LoginUser)
        this.router.post('/logout', userController.LogoutUser)
        
    }

}


export default new UserRoutes().router;