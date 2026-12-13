import { useState } from "react";

import Inicio from "./pages/Inicio";
import SeleccionPersonaje from "./pages/SeleccionPersonaje";
import Duelo from "./pages/Duelo";
import LibroHechizos from "./pages/LibroHechizos";

import "./App.css";

function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null);

  return (
    <>
      {pantalla === "inicio" && (
        <Inicio cambiarPantalla={setPantalla} />
      )}

      {pantalla === "seleccion" && (
        <SeleccionPersonaje
          cambiarPantalla={setPantalla}
          personajeSeleccionado={personajeSeleccionado}
          seleccionarPersonaje={setPersonajeSeleccionado}
        />
      )}

      {pantalla === "duelo" && (
        <Duelo
          personajeSeleccionado={personajeSeleccionado}
          cambiarPantalla={setPantalla}
        />
      )}

      {pantalla === "hechizos" && (
        <LibroHechizos cambiarPantalla={setPantalla} />
      )}
    </>
  )
}

export default App;