import { useEffect, useState } from "react";
import api from "./api";
import SchemaBuilder from "./SchemaBuilder";
import SchemaList from "./SchemaList";

export default function App() {
  const [schemas, setSchemas] = useState([]);

  // Backend se saari schemas laao.
  const loadSchemas = async () => {
    const res = await api.get("/api/schemas");
    setSchemas(res.data);
  };

  useEffect(() => {
    loadSchemas();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-4xl px-4 py-5">
          <h1 className="text-2xl font-bold">MockAPI Generator</h1>
          <p className="text-sm text-slate-500">
            Define a schema and get a live fake-data REST API.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 py-8">
        <SchemaBuilder onCreated={loadSchemas} />
        <SchemaList schemas={schemas} onChanged={loadSchemas} />
      </main>
    </div>
  );
}
