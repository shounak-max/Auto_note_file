import express, { type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import routes from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.get('/', (req: Request, res: Response) => {
  res.send('UDBHAV AI Note Generator API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
