import express from 'express';
import dotenv from 'dotenv';
import usersRouter from './routes/users.js';
import { connectDB } from './db.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
app.use('/api/users', usersRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

const start = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
  });
};

start();
