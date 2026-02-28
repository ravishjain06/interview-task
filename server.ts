import 'dotenv/config';
import express from 'express';
import connectToMongoDb from './utils/databaseConnection.js';
import authRoutes from './routes/authRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

const PORT: number = parseInt(process.env.PORT || '3000', 10);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v2/blog', blogRoutes);


app.use(errorHandler);

await connectToMongoDb();

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
