// src/App.jsx
import { useState } from "react";
import Card from "./components/Card.jsx";
import { conciertos } from "./data/concerts.js";
import "./App.css";

export default function App() {
  const [comprados, setComprados] = useState([]);

  const handleSelect = (id) => {
    setComprados((prev) => [...prev, id]);
  };

  const compradosData = conciertos.filter((c) => comprados.includes(c.id));
  return (
    <div className="app">
      <h2 className="heading">Comprados:</h2>

      <div className="grid">
        {compradosData.length ? (
          compradosData.map((c) => (
            <Card
              id={c.id}
              nombre={c.nombre}
              precio={c.precio}
              btnSelect={handleSelect}
            />
          ))
        ) : (
          <p className="empty">Aún no has comprado conciertos.</p>
        )}
      </div>

      <hr className="divider" />

      <h3 className="heading">Todos los conciertos</h3>
      <div className="grid">
        {conciertos.map((c) => (
          <Card
            id={c.id}
            nombre={c.nombre}
            precio={c.precio}
            btnSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}
