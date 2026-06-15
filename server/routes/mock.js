const express = require("express");
const router = express.Router();
const { faker } = require("@faker-js/faker");
const MockSchema = require("../models/Schema");

// Ek field ke type ke hisaab se ek fake value banata hai.
function generateValue(type) {
  switch (type) {
    case "name":
      return faker.person.fullName();
    case "email":
      return faker.internet.email();
    case "number":
      return faker.number.int({ min: 1, max: 1000 });
    case "date":
      return faker.date.past();
    case "boolean":
      return faker.datatype.boolean();
    case "string":
    default:
      return faker.lorem.word();
  }
}

// GET /api/mock/:id  -> schema ke hisaab se fake data ka array.
// ?count=N se record count override kar sakte ho (max 100).
router.get("/:id", async (req, res) => {
  try {
    const schema = await MockSchema.findById(req.params.id);
    if (!schema) return res.status(404).json({ error: "schema not found" });

    const count = Math.min(Number(req.query.count) || schema.count, 100);

    const records = [];
    for (let i = 0; i < count; i++) {
      const record = {};
      for (const field of schema.fields) {
        record[field.key] = generateValue(field.type);
      }
      records.push(record);
    }

    res.json(records);
  } catch (err) {
    res.status(400).json({ error: "invalid id" });
  }
});

module.exports = router;
