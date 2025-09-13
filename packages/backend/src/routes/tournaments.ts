import { Router } from "express";
import { pool } from "../db";

const router = Router();

// Получить все турниры
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM tournaments ORDER BY start_date DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Ошибка при получении турниров" });
  }
});

// Добавить новый турнир
router.post("/", async (req, res) => {
  const { name, sport, startDate, endDate, description, status } = req.body;
  
  try {
    const { rows } = await pool.query(
      `INSERT INTO tournaments (name, sport, start_date, end_date, description, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, sport, startDate, endDate, description, status]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Ошибка при создании турнира" });
  }
});

// Обновить турнир
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, sport, startDate, endDate, description, status } = req.body;
  
  try {
    const { rows } = await pool.query(
      `UPDATE tournaments 
       SET name = $1, sport = $2, start_date = $3, end_date = $4, 
           description = $5, status = $6
       WHERE id = $7 RETURNING *`,
      [name, sport, startDate, endDate, description, status, id]
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Ошибка при обновлении турнира" });
  }
});

export default router;