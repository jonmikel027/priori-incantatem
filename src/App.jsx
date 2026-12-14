import { useState, useEffect } from "react";

import Inicio from "./pages/Inicio/Inicio";
import SeleccionPersonaje from "./pages/SeleccionPersonajes/SeleccionPersonaje";
import Duelo from "./pages/Duelo/Duelo";
import LibroHechizos from "./pages/LibroHechizos/LibroHechizos";

import "./App.css";

function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null);
  const [experiencia, setExperiencia] = useState(() => {
    const experienciaGuardada = localStorage.getItem("experiencia");
    return Number(experienciaGuardada) || 0;
  });

  useEffect(() => {
    localStorage.setItem("experiencia", String(experiencia));
  }, [experiencia]);

  function sumarExperiencia(puntosGanados) {
    setExperiencia((experienciaAnterior) =>
      experienciaAnterior + puntosGanados);
  }

  return (
    <>
      {pantalla === "inicio" && (
        <Inicio cambiarPantalla={setPantalla}
          experiencia={experiencia}
        />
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
          sumarExperiencia={sumarExperiencia}
        />
      )}

      {pantalla === "hechizos" && (
        <LibroHechizos cambiarPantalla={setPantalla} />
      )}
    </>
  )
}

export default App;