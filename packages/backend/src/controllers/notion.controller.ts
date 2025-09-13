import { Router } from 'express';
import { notionService } from '../services/notion.service';

const router = Router();

router.get('/tournaments', async (req, res) => {
  try {
    const tournaments = await notionService.getTournaments();
    res.json(tournaments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tournaments' });
  }
});

router.post('/tournaments', async (req, res) => {
  try {
    const tournament = await notionService.createTournament(req.body);
    res.json(tournament);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create tournament' });
  }
});

export const notionController = router;