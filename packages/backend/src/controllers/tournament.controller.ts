import { Request, Response } from 'express';
import { pool } from '../db/config';

export class TournamentController {
  async getAllTournaments(req: Request, res: Response) {
    try {
      const result = await pool.query('SELECT * FROM tournaments ORDER BY created_at DESC');
      res.json(result.rows);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch tournaments' });
    }
  }

  async getTournamentById(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const result = await pool.query('SELECT * FROM tournaments WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Tournament not found' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch tournament' });
    }
  }

  async createTournament(req: Request, res: Response) {
    const { name, sport, start_date } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO tournaments (name, sport, start_date) VALUES ($1, $2, $3) RETURNING *',
        [name, sport, start_date]
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create tournament' });
    }
  }

  async updateTournament(req: Request, res: Response) {
    const { id } = req.params;
    const { name, sport, start_date } = req.body;
    try {
      const result = await pool.query(
        'UPDATE tournaments SET name = $1, sport = $2, start_date = $3 WHERE id = $4 RETURNING *',
        [name, sport, start_date, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Tournament not found' });
      }
      res.json(result.rows[0]);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update tournament' });
    }
  }

  async deleteTournament(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const result = await pool.query('DELETE FROM tournaments WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Tournament not found' });
      }
      res.json({ message: 'Tournament deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete tournament' });
    }
  }
}