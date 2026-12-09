import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Firebase/config.js";
import "./SelectorSala.css";

// Devuelve el nombre a mostrar de una sala, tolerando distintos nombres de campo
const obtenerNombre = (sala) =>
  sala.nombreSala || sala.nombre || sala.sala || sala.id;

// Campos extra del documento (distintos del nombre) para mostrarlos como detalle
const CAMPOS_NOMBRE = ["nombreSala", "nombre", "sala"];
const obtenerDetalles = (sala) =>
  Object.entries(sala).filter(
    ([clave, valor]) =>
      clave !== "id" &&
      !CAMPOS_NOMBRE.includes(clave) &&
      (typeof valor === "string" || typeof valor === "number")
  );

const SelectorSala = ({ salaSeleccionadaId, onSeleccionarSala }) => {
  const [salas, setSalas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // LECTURA: trae todos los documentos de la colección salas_computo
  useEffect(() => {
    const cargarSalas = async () => {
      try {
        const snapshot = await getDocs(collection(db, "salas_computo"));
        const datos = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        setSalas(datos);
      } catch (err) {
        console.error("Error cargando salas_computo:", err);
        setError(
          "No se pudieron cargar las salas. Revisa tu conexión y las reglas de Firestore."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarSalas();
  }, []);

  if (cargando) {
    return <p className="salas__mensaje">Cargando salas de cómputo...</p>;
  }

  if (error) {
    return <p className="salas__error">{error}</p>;
  }

  return (
    <section className="salas">
      <h2 className="salas__titulo">1. Elige la sala del incidente</h2>

      {salas.length === 0 ? (
        <p className="salas__mensaje">
          No hay salas en la colección salas_computo. Agrega documentos en Firestore.
        </p>
      ) : (
        <div className="salas__grid">
          {salas.map((sala) => {
            const esSeleccionada = sala.id === salaSeleccionadaId;

            return (
              <article
                key={sala.id}
                className={`salas__card ${
                  esSeleccionada ? "salas__card--seleccionada" : ""
                }`}
              >
                <h3 className="salas__nombre">{obtenerNombre(sala)}</h3>

                {obtenerDetalles(sala).map(([clave, valor]) => (
                  <p key={clave} className="salas__dato">
                    <strong>{clave}:</strong> {valor}
                  </p>
                ))}

                <button
                  type="button"
                  className="salas__boton"
                  aria-pressed={esSeleccionada}
                  onClick={() => onSeleccionarSala(sala)}
                >
                  {esSeleccionada ? "Sala seleccionada" : "Seleccionar sala"}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default SelectorSala;
