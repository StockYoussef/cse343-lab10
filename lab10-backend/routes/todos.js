const express = require("express");
const mongoose = require("mongoose");
const Todo = require("../models/Todo");

const router = express.Router();

// readyState 1 means connected
router.use((req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database not connected" });
  }
  next();
});

router.get("/", async (req, res) => {
  res.json(await Todo.find().sort({ createdAt: -1 }));
});

router.post("/", async (req, res) => {
  const todo = await Todo.create({ title: req.body?.title });
  res.status(201).json(todo);
});

router.patch("/:id", async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  if (req.body?.title !== undefined) todo.title = req.body.title;
  if (req.body?.done !== undefined) todo.done = req.body.done;
  res.json(await todo.save());
});

router.delete("/:id", async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.status(204).end();
});

module.exports = router;
