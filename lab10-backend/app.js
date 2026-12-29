const express = require("express");
const cors = require("cors");
const todoRoutes = require("./routes/todos");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/", (req, res) => res.send("Lab 10 API is running"));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/todos", todoRoutes);

app.use((err, req, res, next) => {
  const badRequest =
    err.name === "ValidationError" || err.name === "CastError" || err.status === 400;
  if (!badRequest) console.error(err);
  res
    .status(badRequest ? 400 : 500)
    .json({ error: badRequest ? err.message : "Server error" });
});

module.exports = app;
