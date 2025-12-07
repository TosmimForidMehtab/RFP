import express from 'express';
import { connectDB } from './config/database.js';
import rfpRoutes from './routes/rfpRoutes.js';
import vendorRoutes from './routes/vendorRoutes.js';
import proposalRoutes from './routes/proposalRoutes.js';
import { PORT } from './config/env.js';
import cors from 'cors';

connectDB();


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.use('/api/rfps', rfpRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/proposals', proposalRoutes);


app.listen(PORT || 5000, () =>
console.log(`Server running on port ${PORT}`)
);