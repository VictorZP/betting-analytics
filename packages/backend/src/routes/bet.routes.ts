import { Router } from 'express';
import { BetController } from '../controllers/bet.controller';

const router = Router();
const betController = new BetController();

router.get('/bets', betController.getAllBets);
router.get('/bets/:id', betController.getBetById);
router.post('/bets', betController.createBet);
router.put('/bets/:id', betController.updateBet);
router.delete('/bets/:id', betController.deleteBet);

export default router;