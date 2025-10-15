import express from 'express';
import cors from 'cors';
import routes from './src/routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;
// const allowedOrigins = ['http://localhost:3000', 'https://127.0.0.1:3000', 'http://example.com'];

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
