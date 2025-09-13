import express from "express";
import cors from "cors";
import { pool } from "./db";
import betsRouter from "./routes/bets";
import tournamentsRouter from "./routes/tournaments";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Маршруты
app.use("/api/bets", betsRouter);
app.use("/api/tournaments", tournamentsRouter);

// Проверка подключения к базе данных
pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("Error connecting to the database", err);
  } else {
    console.log("Database connected successfully");
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});