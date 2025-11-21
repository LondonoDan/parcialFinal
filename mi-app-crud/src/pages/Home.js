// src/pages/Home.js
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  // Datos de prueba (luego vendrán de Firestore)
  const [items, setItems] = useState([
    { id: "1", title: "Primer item", description: "Descripción de prueba" },
    { id: "2", title: "Segundo item", description: "" },
  ]);

  const handleDelete = (id) => {
    setItems(items.filter((it) => it.id !== id));
  };

  return (
    <div>
      <h2>Items</h2>
      <button onClick={() => navigate("/new")}>Nuevo item</button>
      <ul>
        {items.map((it) => (
          <li key={it.id} style={{ marginBottom: 12 }}>
            <strong>{it.title}</strong>
            {it.description && <p>{it.description}</p>}
            <Link to={`/edit/${it.id}`}>Editar</Link>{" "}
            <button onClick={() => handleDelete(it.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
