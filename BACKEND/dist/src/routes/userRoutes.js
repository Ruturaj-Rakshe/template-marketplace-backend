"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const userController_1 = require("../controllers/userController");
class UserRoutes {
    constructor() {
        this.router = express.Router();
        this.init();
    }
    init() {
        this.router.post('/signup', userController_1.default.SignupUser);
        this.router.post('/login', userController_1.default.LoginUser);
        this.router.post('/logout', userController_1.default.LogoutUser);
    }
}
exports.default = new UserRoutes().router;
//# sourceMappingURL=userRoutes.js.map