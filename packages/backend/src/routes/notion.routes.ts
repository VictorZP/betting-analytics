import { Router } from 'express';
import { notionService } from '../services/notion.service';

const router = Router();

router.get('/tournaments', async (req, res) => {
  try {
    const tournaments = await notionService.getTournaments();
    res.json(tournaments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tournaments from Notion' });
  }
});

router.patch('/tournaments/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await notionService.updateTournamentStatus(id, status);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update tournament status' });
  }
});

export default router;