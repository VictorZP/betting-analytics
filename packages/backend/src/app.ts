import express from 'express';
import cors from 'cors';
import tournamentRoutes from './routes/tournament.routes';
import betRoutes from './routes/bet.routes';

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', tournamentRoutes);
app.use('/api', betRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;