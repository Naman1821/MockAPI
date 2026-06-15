import { useState } from "react";
import api from "./api";

export default function SchemaList({ schemas, onChanged }) {
  // id -> formatted JSON preview text
  const [preview, setPreview] = useState({});

  // Endpoint URL banane ke liye base: prod mein VITE_API_URL, dev mein current origin.
  const apiBase = import.meta.env.VITE_API_URL || window.location.origin;
  const endpointUrl = (id) => `${apiBase}/api/mock/${id}`;

  const copy = (id) => navigator.clipboard.writeText(endpointUrl(id));

  const showPreview = async (id) => {
    const res = await api.get(`/api/mock/${id}`);
    setPreview({ ...preview, [id]: JSON.stringify(res.data, null, 2) });
  };

  const remove = async (id) => {
    await api.delete(`/api/schemas/${id}`);
    onChanged();
  };

  if (schemas.length === 0) {
    return (
      <p className="text-center text-slate-400">
        No schemas yet. Create one above.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Your schemas</h2>

      {schemas.map((s) => (
        <div key={s._id} className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">{s.name}</h3>
              <p className="text-xs text-slate-500">
                {s.fields.map((f) => f.key).join(", ")} · {s.count} records
              </p>
            </div>
            <button
              onClick={() => remove(s._id)}
              className="text-sm text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <code className="flex-1 truncate rounded bg-slate-100 px-3 py-2 text-sm">
              GET {endpointUrl(s._id)}
            </code>
            <button
              onClick={() => copy(s._id)}
              className="rounded-lg border px-3 py-2 text-sm hover:bg-slate-100"
            >
              Copy
            </button>
            <button
              onClick={() => showPreview(s._id)}
              className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-white hover:bg-slate-700"
            >
              Preview
            </button>
          </div>

          {preview[s._id] && (
            <pre className="mt-3 max-h-64 overflow-auto rounded-lg bg-slate-900 p-4 text-xs text-green-300">
{preview[s._id]}
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
