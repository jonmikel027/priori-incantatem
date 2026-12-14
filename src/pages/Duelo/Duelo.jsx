import useClima from "../../hooks/useClima";
import useDuelo from "../../hooks/useDuelo";

import MarcadorDuelo from "../../components/MarcadorDuelo/MarcadorDuelo";
import EscenarioDuelo from "../../components/EscenarioDuelo/EscenarioDuelo";
import ControlesDuelo from "../../components/ControlesDuelo/ControlesDuelo";
import ResultadoDuelo from "../../components/ResultadoDuelo/ResultadoDuelo";

import "./Duelo.css";

/*
Coordina la pantalla de combate.

1. Obtener el clima y la lógica del duelo mediante sus hooks.
2. Gestionar la salida, cancelando cualquier ronda pendiente.
3. Mostrar la navegación y conectar los componentes visuales.
*/

function Duelo({
    personajeSeleccionado,
    cambiarPantalla,
    sumarExperiencia
}) {
    // 1. Obtener los datos y acciones de los hooks.
    const { codigoClima, errorClima, ambiente } = useClima();

    const {
        rival,
        vidasJugador,
        vidasRival,
        hechizosJugador,
        hechizoJugador,
        hechizoRival,
        faseRonda,
        ganadorRonda,
        resultadoRonda,
        animando,
        dueloTerminado,
        jugadorGanador,
        experienciaGanada,
        jugarRonda,
        reiniciarDuelo,
        cancelarSecuencia
    } = useDuelo(personajeSeleccionado, sumarExperiencia);

    // 2. Cancelar los eventos pendientes antes de cambiar de pantalla.
    function salirDelDuelo(pantalla) {
        cancelarSecuencia();
        cambiarPantalla(pantalla);
    }

    // 3. Conectar la navegación, el escenario y los controles.
    return (
        <main className="duelo">
            <header className="duelo__cabecera">
                <div>
                    <h1>Expelliarmus</h1>
                    <p>Club de duelo</p>
                </div>

                <nav
                    className="duelo__acciones"
                    aria-label="Opciones del duelo"
                >
                    <button
                        type="button"
                        onClick={() => salirDelDuelo("inicio")}
                    >
                        ← Inicio
                    </button>

                    <button
                        type="button"
                        onClick={() => salirDelDuelo("seleccion")}
                    >
                        Cambiar personaje
                    </button>

                    <button
                        type="button"
                        onClick={reiniciarDuelo}
                    >
                        ↻ Revancha
                    </button>
                </nav>
            </header>

            <section
                className="duelo__arena"
                aria-label="Arena de duelo"
            >
                <EscenarioDuelo
                    personajeSeleccionado={personajeSeleccionado}
                    rival={rival}
                    ambiente={ambiente}
                    codigoClima={codigoClima}
                    errorClima={errorClima}
                    hechizoJugador={hechizoJugador}
                    hechizoRival={hechizoRival}
                    faseRonda={faseRonda}
                    ganadorRonda={ganadorRonda}
                    animando={animando}
                >
                    <div className="duelo__marcadores">
                        <MarcadorDuelo
                            personaje={personajeSeleccionado}
                            vidas={vidasJugador}
                        />

                        <MarcadorDuelo
                            personaje={rival}
                            vidas={vidasRival}
                            esRival
                        />
                    </div>

                    <ResultadoDuelo
                        resultadoRonda={resultadoRonda}
                        dueloTerminado={dueloTerminado}
                        jugadorGanador={jugadorGanador}
                        rival={rival}
                        experienciaGanada={experienciaGanada}
                        reiniciarDuelo={reiniciarDuelo}
                        cambiarPantalla={salirDelDuelo}
                    />
                </EscenarioDuelo>

                <ControlesDuelo
                    hechizos={hechizosJugador}
                    jugarRonda={jugarRonda}
                    bloqueado={animando || dueloTerminado}
                />

                <a
                    className="duelo__fuente"
                    href="https://open-meteo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Datos meteorológicos: Open-Meteo
                </a>
            </section>
        </main>
    );
}

export default Duelo;