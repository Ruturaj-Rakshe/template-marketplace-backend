import express from 'express';
import cors from 'cors';

class Server {
    public app = express();
    private port = process.env.PORT || 4000;

    private routes(){
        this.app.use('/api',)
    } 
}

const app = express();

app.use(cors());

//This line below, in the easiest language, it
// allows us to accept JSON data in the body of requests
//For eg: when a client sends a POST request with JSON data like this:
// { "name": "John", "age": 30 }
// This middleware will parse that JSON data and make it available
// in the req.body object of our route handlers.
// Without this line, req.body would be undefined for JSON requests.
//Now what is route handlers? Route handlers are the functions
// that get executed when a specific endpoint is hit.
//for eg: app.post('/users', (req, res) => { ... })
app.use(express.json());

//health check endpoint
app.get('/health', (_req, res) => {
    res.status(200).json({status: 'Yup, we good!'})
});

export default app;