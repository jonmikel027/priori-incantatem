import { useState, useEffect } from "react";

import personajes from "../data/personajes.json";
import hechizos from "../data/hechizos.json";
import { obtenerClima } from "../services/clima.js";

function Duelo({ personajeSeleccionado, cambiarPantalla, sumarExperiencia }) {

    const victoriasNecesarias = 2;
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
    const [puntosJugador, setPuntosJugador] = useState(0);
    const [puntosRival, setPuntosRival] = useState(0);
    const [codigoClima, setCodigoClima] = useState(null);
    const [errorClima, setErrorClima] = useState("");

    const dueloTerminado = puntosRival >= victoriasNecesarias || puntosJugador >= victoriasNecesarias;

    const experienciaVictoria = 100;
    const experienciaDerrota = 25;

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

        setTipoHechizoElegido(tipoHechizo);

        const hechizosDisponibles = hechizos.filter(
            (hechizo) => hechizo.tipo === tipoHechizo
        );

        const indiceHechizoAleatorio = Math.floor(
            Math.random() * hechizosDisponibles.length
        );

        const hechizoAleatorio = hechizosDisponibles[indiceHechizoAleatorio];

        setHechizoJugador(hechizoAleatorio);

        const tiposHechizoDisponibles = ["ofensivo", "defensivo", "aturdidor"];
        const indiceAleatorio = Math.floor(Math.random() * tiposHechizoDisponibles.length);
        const tipoHechizoRivalActual = tiposHechizoDisponibles[indiceAleatorio];

        setTipoHechizoRival(tipoHechizoRivalActual);

        const hechizosDisponiblesRival = hechizos.filter(
            (hechizo) => hechizo.tipo === tipoHechizoRivalActual
        );

        const indiceHechizoRival = Math.floor(
            Math.random() * hechizosDisponiblesRival.length
        );

        const hechizoAleatorioRival = hechizosDisponiblesRival[indiceHechizoRival];

        setHechizoRival(hechizoAleatorioRival);

        if (tipoHechizo === tipoHechizoRivalActual) {
            setResultadoRonda("Empate");
        } else if (
            (tipoHechizo === "defensivo" && tipoHechizoRivalActual === "ofensivo") ||
            (tipoHechizo === "aturdidor" && tipoHechizoRivalActual === "defensivo") ||
            (tipoHechizo === "ofensivo" && tipoHechizoRivalActual === "aturdidor")
        ) {
            setResultadoRonda("Has ganado la ronda");
            setPuntosJugador((puntosAnteriores) => puntosAnteriores + 1);

            if (puntosJugador + 1 >= victoriasNecesarias) {
                sumarExperiencia(experienciaVictoria);
            }

        } else {
            setResultadoRonda(rival.nombre + " ha ganado la ronda");
            setPuntosRival((puntosAnteriores) => puntosAnteriores + 1);

            if (puntosRival + 1 >= victoriasNecesarias) {
                sumarExperiencia(experienciaDerrota);
            }
        }
    }

    function reiniciarDuelo() {
        setPuntosJugador(0);
        setPuntosRival(0);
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
            <p>Marcador: {puntosJugador} - {puntosRival}</p>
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
                    {puntosJugador >= victoriasNecesarias
                        ? "Has ganado el duelo"
                        : rival.nombre + "ha ganado el duelo"}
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