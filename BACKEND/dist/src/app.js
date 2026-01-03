"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rootRouter_1 = require("./routes/rootRouter");
const app = express();
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
// Health check endpoint
app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'Yup, we good!' });
});
app.use('/api', rootRouter_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map