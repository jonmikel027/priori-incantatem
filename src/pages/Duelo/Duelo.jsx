import { useState, useEffect } from "react";

import personajes from "../../data/personajes.json";
import hechizos from "../../data/hechizos.json";
import { obtenerClima } from "../../services/clima.js";

import "./Duelo.css";


function Duelo({ personajeSeleccionado, cambiarPantalla, sumarExperiencia }) {

    const rivalesDisponibles = personajes.filter((personaje) => personaje.id !== personajeSeleccionado.id);

    const [rival] = useState(() => {
        const indiceAleatorio = Math.floor(
            Math.random() * rivalesDisponibles.length
        );

        return rivalesDisponibles[indiceAleatorio];
    });

    const [tipoHechizoElegido, setTipoHechizoElegido] = useState(null);
    const [hechizoJugador, setHechizoJugador] = useState(null);
    const [tipoHechizoRival, setTipoHechizoRival] = useState(null);
    const [hechizoRival, setHechizoRival] = useState(null);
    const [resultadoRonda, setResultadoRonda] = useState("");
    const [vidasJugador, setVidasJugador] = useState(personajeSeleccionado.vidas);
    const [vidasRival, setVidasRival] = useState(rival.vidas);
    const [codigoClima, setCodigoClima] = useState(null);
    const [errorClima, setErrorClima] = useState("");

    const dueloTerminado = vidasJugador <= 0 || vidasRival <= 0;
    const experienciaVictoria = rival.experiencia;
    const experienciaDerrota = Math.floor(rival.experiencia * 0.25);

    useEffect(() => {
        let activo = true;

        async function cargarClima() {

            try {
                const codigo = await obtenerClima();

                if (activo) {
                    setCodigoClima(codigo);
                }
            } catch (error) {
                if (activo) {
                    setErrorClima(error.message);
                }
            }
        }

        cargarClima();

        return () => {
            activo = false;
        }
    }, []);

    function jugarRonda(tipoHechizo) {
        if (dueloTerminado) {
            return;
        }

        // Obtener el hechizo asignado al jugador.
        const idHechizoJugador = personajeSeleccionado.hechizos[tipoHechizo];

        const hechizoActualJugador = hechizos.find(
            (hechizo) => hechizo.id === idHechizoJugador
        );

        setTipoHechizoElegido(tipoHechizo);
        setHechizoJugador(hechizoActualJugador);

        // Sortear el tipo que utilizará el rival.
        const tiposHechizoDisponibles = ["ofensivo", "defensivo", "aturdidor"];

        const indiceAleatorio = Math.floor(
            Math.random() * tiposHechizoDisponibles.length
        );

        const tipoHechizoRivalActual = tiposHechizoDisponibles[indiceAleatorio];

        // Obtener el hechizo asignado al rival para ese tipo.
        const idHechizoRival = rival.hechizos[tipoHechizoRivalActual];

        const hechizoActualRival = hechizos.find(
            (hechizo) => hechizo.id === idHechizoRival
        );

        setTipoHechizoRival(tipoHechizoRivalActual);
        setHechizoRival(hechizoActualRival);

        // Resolver la ronda.
        if (tipoHechizo === tipoHechizoRivalActual) {
            setResultadoRonda("Empate");
        } else if (
            (tipoHechizo === "defensivo" && tipoHechizoRivalActual === "ofensivo") ||
            (tipoHechizo === "aturdidor" && tipoHechizoRivalActual === "defensivo") ||
            (tipoHechizo === "ofensivo" && tipoHechizoRivalActual === "aturdidor")
        ) {
            const vidasRestantesRival = Math.max(
                0,
                vidasRival - hechizoActualJugador.danio
            );

            setVidasRival(vidasRestantesRival);
            setResultadoRonda(
                "Has ganado la ronda y causado " +
                hechizoActualJugador.danio +
                " de daño"
            );

            if (vidasRestantesRival === 0) {
                sumarExperiencia(experienciaVictoria);
            }
        } else {
            const vidasRestantesJugador = Math.max(
                0,
                vidasJugador - hechizoActualRival.danio
            );

            setVidasJugador(vidasRestantesJugador);
            setResultadoRonda(
                rival.nombre +
                " ha ganado la ronda y causado " +
                hechizoActualRival.danio +
                " de daño"
            );

            if (vidasRestantesJugador === 0) {
                sumarExperiencia(experienciaDerrota);
            }
        }
    }

    function reiniciarDuelo() {
        setVidasJugador(personajeSeleccionado.vidas);
        setVidasRival(rival.vidas);
        setTipoHechizoElegido(null);
        setTipoHechizoRival(null);
        setResultadoRonda("");
        setHechizoJugador(null);
        setHechizoRival(null);
    }

    let ambiente = "nublado";

    if (codigoClima === 0 || codigoClima === 1) {
        ambiente = "despejado";
    } else if (codigoClima >= 51) {
        ambiente = "mal-tiempo";
    }

    return (
        <main className={`duelo duelo--${ambiente}`}>
            <h1>Duelo</h1>
            <p>Tu personaje: {personajeSeleccionado.nombre}</p>
            <p>Tu rival: {rival.nombre}</p>
            <p>Tus vidas: {vidasJugador} / {personajeSeleccionado.vidas}</p>
            <p>Vidas del rival: {vidasRival} / {rival.vidas}</p>
            <p>Ambiente: {ambiente}</p>
            {errorClima ? (
                <p>No se pudo consultar el clima: {errorClima}</p>
            ) : (
                <p>Código del clima: {codigoClima ?? "Cargando..."}</p>
            )}
            <button
                type="button"
                onClick={() => jugarRonda("ofensivo")}
                disabled={dueloTerminado}
            >
                Ofensivo
            </button>

            <button
                type="button"
                onClick={() => jugarRonda("defensivo")}
                disabled={dueloTerminado}
            >
                Defensivo
            </button>

            <button
                type="button"
                onClick={() => jugarRonda("aturdidor")}
                disabled={dueloTerminado}
            >
                Aturdidor
            </button>

            {tipoHechizoElegido && (
                <p>Has elegido un hechizo de tipo {tipoHechizoElegido}</p>
            )}
            {hechizoJugador && (
                <p>Tu hechizo: {hechizoJugador.nombre}</p>
            )}

            {tipoHechizoRival && (
                <p>El rival ha elegido un hechizo de tipo {tipoHechizoRival}</p>
            )}
            {hechizoRival && (
                <p>Hechizo del rival: {hechizoRival.nombre}</p>
            )}

            {resultadoRonda && (
                <p>{resultadoRonda}</p>
            )}

            {dueloTerminado && (
                <p>
                    {vidasRival <= 0
                        ? "Has ganado el duelo"
                        : rival.nombre + " ha ganado el duelo"}
                </p>
            )}

            <button
                type="button"
                onClick={() => cambiarPantalla("seleccion")}
            >
                Volver a elegir personaje
            </button>

            <button
                type="button"
                onClick={() => cambiarPantalla("inicio")}
            >
                Volver al inicio
            </button>

            <button
                type="button"
                onClick={reiniciarDuelo}            >
                Revancha
            </button>

        </main>
    );
}

export default Duelo;