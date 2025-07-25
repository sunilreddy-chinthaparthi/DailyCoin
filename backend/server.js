import express from "express";
import dotenv, { config } from "dotenv";
import { sql } from "./config/db.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT;

async function initDB() {
  try {
    await sql`CREATE TABLE IF NOT EXISTS transactions(
      id SERIAL PRIMARY KEY,
      amount DECIMAL NOT NULL,
      type VARCHAR(50) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`;
  } catch (error) {}
}

connectDB(process.env.Database_URL);

app.get("/", (req, res) => {
  res.send("Hello, sunil its working !");
});

console.log("my port :", process.env.PORT);

app.listen(PORT, () => {
  console.log("Server is running on port ", PORT);
});
