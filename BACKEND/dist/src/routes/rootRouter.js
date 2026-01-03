"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const userRoutes_1 = require("./userRoutes");
const templateRoutes_1 = require("./templateRoutes");
const orderRoutes_1 = require("./orderRoutes");
const cartRoutes_1 = require("./cartRoutes");
const templateDetailRoutes_1 = require("./templateDetailRoutes");
class RootRouter {
    constructor() {
        this.router = express.Router();
        this.registerRoutes();
    }
    registerRoutes() {
        // Here you can import and use other routers
        // For example:
        // this.router.use('/users', usersRouter);
        this.router.use('/user', userRoutes_1.default);
        this.router.use('/templates', templateRoutes_1.default);
        this.router.use('/templateMetadata', templateDetailRoutes_1.default);
        this.router.use('/cart', cartRoutes_1.default);
        this.router.use('/orders', orderRoutes_1.default);
    }
}
exports.default = new RootRouter().router;
//# sourceMappingURL=rootRouter.js.map