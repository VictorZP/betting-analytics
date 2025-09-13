import { Router } from 'express';
import { TournamentController } from '../controllers/tournament.controller';

const router = Router();
const tournamentController = new TournamentController();

router.get('/tournaments', tournamentController.getAllTournaments);
router.get('/tournaments/:id', tournamentController.getTournamentById);
router.post('/tournaments', tournamentController.createTournament);
router.put('/tournaments/:id', tournamentController.updateTournament);
router.delete('/tournaments/:id', tournamentController.deleteTournament);

export default router;