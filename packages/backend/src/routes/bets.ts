import { Router } from "express";
import { pool } from "../db";

const router = Router();

// Получить все ставки
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM bets ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Ошибка при получении ставок" });
  }
});

// Добавить новую ставку
router.post("/", async (req, res) => {
  const { tournament, match, betType, odds, stake, bookmaker } = req.body;
  
  try {
    const { rows } = await pool.query(
      `INSERT INTO bets (tournament, match, bet_type, odds, stake, bookmaker)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [tournament, match, betType, odds, stake, bookmaker]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Ошибка при создании ставки" });
  }
});

// Обновить статус ставки
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { status, result } = req.body;
  
  try {
    const { rows } = await pool.query(
      `UPDATE bets SET status = $1, result = $2
       WHERE id = $3 RETURNING *`,
      [status, result, id]
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Ошибка при обновлении ставки" });
  }
});

export default router;