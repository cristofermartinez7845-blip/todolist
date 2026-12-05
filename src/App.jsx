import { useState } from "react";
import "./App.css";

function App() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState("");

  const agregar = () => {
    if (texto.trim() === "") return;
    setTareas([...tareas, { id: Date.now(), texto, hecha: false }]);
    setTexto("");
  };

  const alternar = (id) =>
    setTareas(tareas.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));

  const eliminar = (id) => setTareas(tareas.filter((t) => t.id !== id));

  return (
    <div className="app">
      <h1>Mi ToDoList</h1>
      <div className="entrada">
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && agregar()}
          placeholder="Escribe una tarea..."
        />
        <button onClick={agregar}>Agregar una tarea</button>
      </div>
      <ul>
        {tareas.map((t) => (
          <li key={t.id}>
            <span
              onClick={() => alternar(t.id)}
              style={{ textDecoration: t.hecha ? "line-through" : "none" }}
            >
              {t.texto}
            </span>
            <button onClick={() => eliminar(t.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;