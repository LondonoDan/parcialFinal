// src/pages/Form.js
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Form() {
  const { id } = useParams(); // si existe, es edición
  const navigate = useNavigate();

  // Estado local
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Simulación de carga de datos (cuando hay id)
  useEffect(() => {
    if (id) {
      // Aquí luego traeremos el item desde Firestore
      setTitle("Item de prueba");
      setDescription("Descripción de prueba");
    }
  }, [id]);

  const handleSave = () => {
    if (!title.trim()) {
      alert("El título es obligatorio");
      return;
    }
    // Aquí luego guardaremos en Firestore
    console.log("Guardado:", { title, description });
    navigate("/");
  };

  return (
    <div>
      <h2>{id ? "Editar item" : "Nuevo item"}</h2>
      <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
        <input
          placeholder="Título (obligatorio)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Descripción (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button onClick={handleSave}>Guardar</button>
        <button onClick={() => navigate("/")}>Cancelar</button>
      </div>
    </div>
  );
}
