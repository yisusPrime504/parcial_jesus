import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../Firebase/config.js";
import "./FormularioIncidencia.css";

const estadoInicial = {
  numeroEquipo: "",
  prioridad: "baja",
  descripcionfalla: "",
  reportadopor: ""
};

const FormularioIncidencia = ({ salaSeleccionada }) => {
  const [formData, setFormData] = useState(estadoInicial);
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

  // Mismo nombre que usa SelectorSala para mostrar la sala
  const nombreSala = salaSeleccionada
    ? salaSeleccionada.nombreSala ||
      salaSeleccionada.nombre ||
      salaSeleccionada.sala ||
      salaSeleccionada.id
    : "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ESCRITURA: guarda el ticket en la colección reportes_fallas
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: "", texto: "" });

    if (!salaSeleccionada) {
      setMensaje({ tipo: "error", texto: "Primero elige una sala." });
      return;
    }

    if (
      !formData.numeroEquipo.trim() ||
      !formData.reportadopor.trim() ||
      !formData.descripcionfalla.trim()
    ) {
      setMensaje({
        tipo: "error",
        texto: "Completa el número del equipo, tu nombre y la descripción de la falla."
      });
      return;
    }

    try {
      setEnviando(true);
      await addDoc(collection(db, "reportes_fallas"), {
        sala: nombreSala,
        numeroEquipo: formData.numeroEquipo.trim(),
        descripcionfalla: formData.descripcionfalla.trim(),
        reportadopor: formData.reportadopor.trim(),
        prioridad: formData.prioridad
      });

      setMensaje({ tipo: "ok", texto: "Ticket guardado correctamente." });
      setFormData(estadoInicial);
    } catch (error) {
      console.error("Error al guardar en reportes_fallas:", error);
      setMensaje({
        tipo: "error",
        texto: "No se pudo guardar el ticket. Revisa las reglas de Firestore."
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="incidencia">
      <h2 className="incidencia__titulo">2. Reporta la falla</h2>

      <form className="incidencia__form" onSubmit={handleSubmit}>
        <div className="incidencia__campo">
          <span className="incidencia__label">Sala seleccionada</span>
          <p className="incidencia__sala">
            {nombreSala || "Aún no has elegido una sala arriba."}
          </p>
        </div>

        <div className="incidencia__campo">
          <label className="incidencia__label" htmlFor="numeroEquipo">
            Número del equipo
          </label>
          <input
            id="numeroEquipo"
            name="numeroEquipo"
            type="text"
            className="incidencia__input"
            placeholder="Ej. pc-12"
            value={formData.numeroEquipo}
            onChange={handleChange}
          />
        </div>

        <div className="incidencia__campo">
          <label className="incidencia__label" htmlFor="prioridad">
            Prioridad
          </label>
          <select
            id="prioridad"
            name="prioridad"
            className="incidencia__select"
            value={formData.prioridad}
            onChange={handleChange}
          >
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
        </div>

        <div className="incidencia__campo">
          <label className="incidencia__label" htmlFor="descripcionfalla">
            Descripción del daño
          </label>
          <textarea
            id="descripcionfalla"
            name="descripcionfalla"
            rows="3"
            className="incidencia__textarea"
            placeholder="Ej. La pantalla no enciende"
            value={formData.descripcionfalla}
            onChange={handleChange}
          />
        </div>

        <div className="incidencia__campo">
          <label className="incidencia__label" htmlFor="reportadopor">
            Reportado por
          </label>
          <input
            id="reportadopor"
            name="reportadopor"
            type="text"
            className="incidencia__input"
            placeholder="Tu nombre"
            value={formData.reportadopor}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="incidencia__boton"
          disabled={enviando || !salaSeleccionada}
        >
          {enviando ? "Guardando..." : "Guardar ticket"}
        </button>
      </form>

      {mensaje.texto && (
        <p
          className={`incidencia__mensaje incidencia__mensaje--${mensaje.tipo}`}
          role="status"
        >
          {mensaje.texto}
        </p>
      )}
    </section>
  );
};

export default FormularioIncidencia;
