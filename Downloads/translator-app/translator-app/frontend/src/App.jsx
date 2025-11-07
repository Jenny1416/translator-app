import React, { useEffect, useState } from "react";
import { listWords, createWord, updateWord, deleteWord, translate } from "./api";

function WordForm({ onSave, current }) {
  const [spanish, setSpanish] = useState(current?.spanish || "");
  const [english, setEnglish] = useState(current?.english || "");

  useEffect(() => {
    setSpanish(current?.spanish || "");
    setEnglish(current?.english || "");
  }, [current]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!spanish.trim() || !english.trim()) return;
    await onSave({ spanish: spanish.trim(), english: english.trim(), id: current?.id });
    setSpanish("");
    setEnglish("");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{current ? "Editar par ES/EN" : "Nuevo par ES/EN"}</h3>
      <div className="row">
        <label>Español</label>
        <input value={spanish} onChange={(e)=>setSpanish(e.target.value)} placeholder="perro" />
      </div>
      <div className="row">
        <label>Inglés</label>
        <input value={english} onChange={(e)=>setEnglish(e.target.value)} placeholder="dog" />
      </div>
      <div className="row">
        <button type="submit">{current ? "Actualizar" : "Agregar"}</button>
      </div>
    </form>
  );
}

function WordList({ items, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>Diccionario</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Español</th>
            <th>Inglés</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(w => (
            <tr key={w.id}>
              <td>{w.id}</td>
              <td>{w.spanish}</td>
              <td>{w.english}</td>
              <td className="actions">
                <button onClick={() => onEdit(w)}>Editar</button>
                <button className="danger" onClick={() => onDelete(w.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Translator() {
  const [input, setInput] = useState("");
  const [direction, setDirection] = useState(""); // "", "es", "en"
  const [result, setResult] = useState("");

  const doTranslate = async () => {
    setResult("");
    if (!input.trim()) return;
    const data = await translate(input.trim(), direction);
    if (data && data.translation) setResult(data.translation);
    else setResult("No encontrado");
  };

  return (
    <div className="card">
      <h3>Traductor rápido</h3>
      <div className="row">
        <label>Texto</label>
        <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="hola / hello" />
      </div>
      <div className="row">
        <label>Dirección</label>
        <select value={direction} onChange={(e)=>setDirection(e.target.value)}>
          <option value="">Auto</option>
          <option value="es">ES → EN</option>
          <option value="en">EN → ES</option>
        </select>
      </div>
      <div className="row">
        <button onClick={doTranslate}>Traducir</button>
      </div>
      <div className="row">
        <input readOnly value={result} placeholder="Traducción" />
      </div>
    </div>
  );
}

export default function App() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [current, setCurrent] = useState(null);

  const load = async () => {
    const data = await listWords(q.trim());
    setItems(data);
  };

  useEffect(() => { load(); }, [q]);

  const handleSave = async ({ id, spanish, english }) => {
    if (id) await updateWord(id, { spanish, english });
    else await createWord({ spanish, english });
    setCurrent(null);
    await load();
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar registro?")) return;
    await deleteWord(id);
    await load();
  };

  return (
    <div className="container">
      <header>
        <h1>Traductor ES ⇄ EN</h1>
        <div className="search">
          <input
            value={q}
            onChange={(e)=>setQ(e.target.value)}
            placeholder="Buscar... (es/en)"
          />
          <button onClick={load}>Buscar</button>
        </div>
      </header>
      <main className="grid">
        <div>
          <WordForm onSave={handleSave} current={current} />
          <Translator />
        </div>
        <WordList items={items} onEdit={setCurrent} onDelete={handleDelete} />
      </main>
      <footer>
        <small>Jenifer Lopez</small>
      </footer>
    </div>
  );
}
