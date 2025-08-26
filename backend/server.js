import express from "express";
import dotenv from "dotenv";
import { sql } from "./config/db.js";
import rateLimiter from "./middleware/rateLimmiter.js";

import transactionsRoute from "./routes/transactionsRoute.js";

dotenv.config();
const app = express();

//built in middle ware
app.use(rateLimiter);

app.use(express.json());

const PORT = process.env.PORT || 5001;

app.get("/", (req, res) => {
  res.send("Hello, sunil its working!");
});

app.use("/api/transactions", transactionsRoute);

//console.log("my port:", process.env.PORT);

async function initDB() {
  try {
    await sql`CREATE TABLE IF NOT EXISTS transactions(
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      category VARCHAR(255) NOT NULL,
      created_at TIMESTAMP NOT Null DEFAULT CURRENT_TIMESTAMP
    )`;

    console.log("Database initialized successfully");
  } catch (error) {
    console.log("Error initializing database:", error);
    process.exit(1); //status code 1 indicates an error 0 is success
  }
}

// app.listen(PORT, () => {
//   console.log("Server is up and running on port:", PORT);
// });

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is up and running on PORT:", PORT);
  });
});
