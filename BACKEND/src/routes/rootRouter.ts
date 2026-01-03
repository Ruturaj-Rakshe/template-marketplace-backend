import * as express from 'express';
import userRoutes from './userRoutes';
import templateRoutes from './templateRoutes';
import orderRoutes from './orderRoutes';
import cartRoutes from './cartRoutes';
import templateMetadataRoutes from './templateDetailRoutes';




class RootRouter {
    public router = express.Router()

    constructor() {
        this.registerRoutes();
    }

    private registerRoutes() {
        // Here you can import and use other routers
        // For example:
        // this.router.use('/users', usersRouter);

        this.router.use('/user', userRoutes);
        this.router.use('/templates', templateRoutes);
        this.router.use('/templateMetadata', templateMetadataRoutes);
        this.router.use('/cart', cartRoutes);
        this.router.use('/orders', orderRoutes);

    }
}

export default new RootRouter().router;