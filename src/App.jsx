import { useState } from "react";
import Inicio from "./pages/Inicio";
import "./App.css";

function App() {
  const [pantalla, setPantalla] = useState("inicio")

  return (
    <>
      {pantalla === "inicio" && (
        <Inicio cambiarPantalla={setPantalla} />
      )}

      {pantalla === "seleccion" && (
        <main>
          <h1>Elige tu personaje</h1>
          <button type="button" onClick={() => setPantalla("inicio")} >
            Volver al inicio
          </button>
        </main>
      )}

      {pantalla === "hechizos" && (
        <main>
          <h1>Libro de hechizos</h1>
          <button type="button" onClick={() => setPantalla("inicio")}>
            Volver al inicio
          </button>
        </main>
      )}
    </>
  )
}

export default App;