import express from 'express' ;
import dotenv from 'dotenv';
import connectDB from './data_base/connection.js';
import authRouter from './routers/authrouthers.js';
import productRouter from './routers/productRouter.js'; 
import oxygenRouter from './routers/oxygenRouter.js';
import characterRouter from './routers/characterRouter.js';
import {product} from './middleware/authMiddleware.js';

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Hello, World!' });
});

app.get("/heartbeat", (req, res) => {
    res.status(200).json({ message: 'Server is alive!' });
});

app.get("/list", (req, res) => { 
    const items = ['Yashwanth', 'Vishwanath', 'Vrushank'];
    res.status(200).json({ message : 'List of Idiots: ' + items.join(', ') });
});

app.use("/api/v1/auth", authRouter);

app.use("/api/v1/product", productRouter);

app.use("/api/v1/oxygen", oxygenRouter);

app.use("/api/v1/character", characterRouter);

// app.listen(port-Number, function)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});