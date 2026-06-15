const mongoose = require("mongoose");

// Ek "field" = generated record mein ek property.
// key  = field ka naam (e.g. "email")
// type = us field ke liye kis tarah ka fake data banana hai
const fieldSchema = new mongoose.Schema(
  {
    key: { type: String, required: true },
    type: {
      type: String,
      enum: ["string", "number", "email", "date", "boolean", "name"],
      default: "string",
    },
  },
  { _id: false } // har field ko alag id ki zaroorat nahi
);

// MockSchema = user ka banaya hua ek "resource" jiska live mock API banega.
const mockSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    fields: { type: [fieldSchema], required: true },
    count: { type: Number, default: 10, min: 1, max: 100 }, // kitne records generate karne hain
  },
  { timestamps: true }
);

module.exports = mongoose.model("MockSchema", mockSchema);
