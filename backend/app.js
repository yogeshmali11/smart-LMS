import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import connectDB from './config/db.js';

dotenv.config();

const app = express();

// connecting to db
connectDB();

app.use(express.json());
app.use(cors());
if(process.env.NODE_ENV === 'dev'){
    app.use(morgan('dev'));
}

app.get('/', (req, res)=>{
    res.send("Hello");
});

const port = process.env.PORT || 3000;
app.listen(port);