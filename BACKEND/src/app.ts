import * as express from 'express';
import * as cors from 'cors';
import * as cookieParser from 'cookie-parser';
import rootRouter from './routes/rootRouter';

const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser()); 

// Health check endpoint
app.get('/health', (_req: express.Request, res: express.Response) => {
    res.status(200).json({status: 'Yup, we good!'})
});


app.use('/api', rootRouter);

export default app;