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
      user_id VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      amount DECIMAL(10, 2) NOT NULL, 
      category VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`;

    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
    process.exit(1); //status code 1 indicates an error
  }
}

//connectDB(process.env.Database_URL);

// app.get("/", (req, res) => {
//   res.send("Hello, sunil its working !");
// });

app.post("/api/transactions", async (req, res) => {
  try {
    const { title, amount, category, user_id } = req.query;
    if (!title || !amount || !category || !user_id === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    await sql`
      INSERT INTO transactions (user_id, title, amount, category)
      VALUES (${user_id}, ${title}, ${amount}, ${category})
      RETURNING *
    `;
    console.log("Transaction added successfully");
    return res.status(201).json({ message: "Transaction added successfully" });
  } catch (error) {
    console.error("Error processing transaction:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

//console.log("my port :", process.env.PORT);
initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is up and running on PORT:", PORT);
  });
});
