import { useState } from "react";
import api from "./api";

const TYPES = ["string", "number", "email", "date", "boolean", "name"];

export default function SchemaBuilder({ onCreated }) {
  const [name, setName] = useState("");
  const [count, setCount] = useState(10);
  const [fields, setFields] = useState([{ key: "", type: "string" }]);
  const [error, setError] = useState("");

  // Ek field ka key/type update karo.
  const updateField = (index, prop, value) => {
    const next = [...fields];
    next[index][prop] = value;
    setFields(next);
  };

  const addField = () => setFields([...fields, { key: "", type: "string" }]);
  const removeField = (index) => setFields(fields.filter((_, i) => i !== index));

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    // Khaali key wale fields hata do.
    const cleanFields = fields.filter((f) => f.key.trim() !== "");
    if (!name.trim() || cleanFields.length === 0) {
      setError("Name and at least one field are required.");
      return;
    }

    try {
      await api.post("/api/schemas", {
        name,
        fields: cleanFields,
        count: Number(count),
      });
      // Form reset + parent ko batao refresh karne ke liye.
      setName("");
      setCount(10);
      setFields([{ key: "", type: "string" }]);
      onCreated();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create schema");
    }
  };

  return (
    <form onSubmit={submit} className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">Create a schema</h2>

      <div className="mb-4 flex gap-3">
        <input
          className="flex-1 rounded-lg border px-3 py-2"
          placeholder="Resource name (e.g. users)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          min="1"
          max="100"
          className="w-28 rounded-lg border px-3 py-2"
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        {fields.map((field, i) => (
          <div key={i} className="flex gap-3">
            <input
              className="flex-1 rounded-lg border px-3 py-2"
              placeholder="field name (e.g. email)"
              value={field.key}
              onChange={(e) => updateField(i, "key", e.target.value)}
            />
            <select
              className="w-40 rounded-lg border px-3 py-2"
              value={field.type}
              onChange={(e) => updateField(i, "type", e.target.value)}
            >
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => removeField(i)}
              className="rounded-lg border px-3 text-slate-500 hover:bg-slate-100"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addField}
        className="mt-3 text-sm text-blue-600 hover:underline"
      >
        + Add field
      </button>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        className="mt-4 block w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
      >
        Create schema
      </button>
    </form>
  );
}
