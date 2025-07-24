import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello, sunil its working!");
});

app.listen(5001, () => {
  console.log("Server is running on port 5001");
});
