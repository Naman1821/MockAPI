const express = require("express");
const router = express.Router();
const MockSchema = require("../models/Schema");

// CREATE: naya schema banao.
router.post("/", async (req, res) => {
  try {
    const { name, fields, count } = req.body;
    if (!name || !Array.isArray(fields) || fields.length === 0) {
      return res.status(400).json({ error: "name and at least one field are required" });
    }
    const schema = await MockSchema.create({ name, fields, count });
    res.status(201).json(schema);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LIST: saari schemas (nayi pehle).
router.get("/", async (_req, res) => {
  try {
    const schemas = await MockSchema.find().sort({ createdAt: -1 });
    res.json(schemas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ONE: ek schema by id.
router.get("/:id", async (req, res) => {
  try {
    const schema = await MockSchema.findById(req.params.id);
    if (!schema) return res.status(404).json({ error: "schema not found" });
    res.json(schema);
  } catch (err) {
    res.status(400).json({ error: "invalid id" });
  }
});

// DELETE: schema hatao.
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await MockSchema.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "schema not found" });
    res.json({ message: "deleted" });
  } catch (err) {
    res.status(400).json({ error: "invalid id" });
  }
});

module.exports = router;
