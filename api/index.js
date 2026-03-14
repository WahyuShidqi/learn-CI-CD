const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Hello from Express" });
});

module.exports = app;

// ! You don't need to define port for vercel like this one
