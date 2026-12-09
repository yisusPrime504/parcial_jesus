import { useState } from "react";
import SelectorSala from "./Components/SelectorSala/SelectorSala";
import FormularioIncidencia from "./Components/FormularioIncidencia/FormularioIncidencia";
import "./App.css";

const App = () => {
  // La sala elegida en SelectorSala se guarda aquí (en el padre) para pasársela al formulario
  const [salaSeleccionada, setSalaSeleccionada] = useState(null);

  return (
    <main className="contenedor">
      <header className="encabezado">
        <h1 className="encabezado__titulo">Soporte Técnico - Salas de Cómputo</h1>
        <p className="encabezado__subtitulo">
          Elige la sala donde ocurrió el incidente y reporta la falla del equipo.
        </p>
      </header>

      <SelectorSala
        salaSeleccionadaId={salaSeleccionada ? salaSeleccionada.id : ""}
        onSeleccionarSala={setSalaSeleccionada}
      />

      <FormularioIncidencia salaSeleccionada={salaSeleccionada} />
    </main>
  );
};

export default App;
