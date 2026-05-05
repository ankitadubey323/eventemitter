import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import './listners/uselistners.js';
import userRoutes from './routes/userrouter.js';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use('/api', userRoutes);

app.listen(PORT, () => {
  console.log(`server is running on port http://localhost:${PORT}`);
});