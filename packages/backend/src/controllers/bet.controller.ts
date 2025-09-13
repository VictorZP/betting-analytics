import { Request, Response } from 'express';
import { pool } from '../db/config';

export class BetController {
  async getAllBets(req: Request, res: Response) {
    try {
      const result = await pool.query(`
        SELECT b.*, t.name as tournament_name 
        FROM bets b 
        JOIN tournaments t ON b.tournament_id = t.id 
        ORDER BY b.created_at DESC
      `);
      res.json(result.rows);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch bets' });
    }
  }

  async getBetById(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const result = await pool.query(`
        SELECT b.*, t.name as tournament_name 
        FROM bets b 
        JOIN tournaments t ON b.tournament_id = t.id 
        WHERE b.id = $1
      `, [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Bet not found' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch bet' });
    }
  }

  async createBet(req: Request, res: Response) {
    const { tournament_id, match, bet_type, odds, stake, bookmaker } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO bets (tournament_id, match, bet_type, odds, stake, bookmaker, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
        [tournament_id, match, bet_type, odds, stake, bookmaker, 'pending']
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create bet' });
    }
  }

  async updateBet(req: Request, res: Response) {
    const { id } = req.params;
    const { status, result } = req.body;
    try {
      const betResult = await pool.query(
        'UPDATE bets SET status = $1, result = $2 WHERE id = $3 RETURNING *',
        [status, result, id]
      );
      if (betResult.rows.length === 0) {
        return res.status(404).json({ error: 'Bet not found' });
      }
      res.json(betResult.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update bet' });
    }
  }

  async deleteBet(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const result = await pool.query('DELETE FROM bets WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Bet not found' });
      }
      res.json({ message: 'Bet deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete bet' });
    }
  }
}