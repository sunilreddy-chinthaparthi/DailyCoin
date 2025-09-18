import express from "express";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimmiter.js";

import transactionsRoute from "./routes/transactionsRoute.js";
import { initDB } from "./config/db.js";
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

// app.listen(PORT, () => {
//   console.log("Server is up and running on port:", PORT);
// });

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is up and running on PORT:", PORT);
  });
});
