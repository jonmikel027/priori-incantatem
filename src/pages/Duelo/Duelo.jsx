import { useState, useEffect, useRef } from "react";

import personajes from "../../data/personajes.json";
import hechizos from "../../data/hechizos.json";

import useClima from "../../hooks/useClima";

import FiguraDuelo from "../../components/FiguraDuelo/FiguraDuelo";

import "./Duelo.css";

function Duelo({
    personajeSeleccionado,
    cambiarPantalla,
    sumarExperiencia
}) {
    const rivalesDisponibles = personajes.filter(
        (personaje) => personaje.id !== personajeSeleccionado.id
    );

    const [rival] = useState(() => {
        const indiceAleatorio = Math.floor(
            Math.random() * rivalesDisponibles.length
        );

        return rivalesDisponibles[indiceAleatorio];
    });

    const [hechizoJugador, setHechizoJugador] = useState(null);
    const [hechizoRival, setHechizoRival] = useState(null);
    const [resultadoRonda, setResultadoRonda] = useState("");

    const [vidasJugador, setVidasJugador] = useState(
        personajeSeleccionado.vidas
    );
    const [vidasRival, setVidasRival] = useState(rival.vidas);

    const [faseRonda, setFaseRonda] = useState("preparada");
    const [ganadorRonda, setGanadorRonda] = useState(null);

    const { codigoClima, errorClima, ambiente } = useClima();

    const temporizadoresRef = useRef([]);
    const rondaEnCursoRef = useRef(false);

    const dueloTerminado = vidasJugador <= 0 || vidasRival <= 0;
    const animando = faseRonda !== "preparada";

    const experienciaVictoria = rival.experiencia;
    const experienciaDerrota = Math.floor(rival.experiencia * 0.25);

    // Consultar el clima al entrar en la pantalla.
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
        };
    }, []);

    // Cancelar cualquier ronda pendiente al salir del duelo.
    useEffect(() => {
        return () => {
            temporizadoresRef.current.forEach(clearTimeout);
        };
    }, []);

    function cancelarSecuencia() {
        temporizadoresRef.current.forEach(clearTimeout);
        temporizadoresRef.current = [];
        rondaEnCursoRef.current = false;
    }

    function jugarRonda(tipoHechizo) {
        if (dueloTerminado || rondaEnCursoRef.current) {
            return;
        }

        const hechizoActualJugador = hechizos.find(
            (hechizo) =>
                hechizo.id === personajeSeleccionado.hechizos[tipoHechizo]
        );

        const tiposDisponibles = ["ofensivo", "defensivo", "aturdidor"];

        const indiceAleatorio = Math.floor(
            Math.random() * tiposDisponibles.length
        );

        const tipoHechizoRival = tiposDisponibles[indiceAleatorio];

        const hechizoActualRival = hechizos.find(
            (hechizo) =>
                hechizo.id === rival.hechizos[tipoHechizoRival]
        );

        if (!hechizoActualJugador || !hechizoActualRival) {
            setResultadoRonda(
                "No se ha encontrado uno de los hechizos asignados."
            );
            return;
        }

        let ganador = "rival";

        if (tipoHechizo === tipoHechizoRival) {
            ganador = "empate";
        } else if (
            (tipoHechizo === "defensivo" &&
                tipoHechizoRival === "ofensivo") ||
            (tipoHechizo === "aturdidor" &&
                tipoHechizoRival === "defensivo") ||
            (tipoHechizo === "ofensivo" &&
                tipoHechizoRival === "aturdidor")
        ) {
            ganador = "jugador";
        }

        rondaEnCursoRef.current = true;

        setHechizoJugador(hechizoActualJugador);
        setHechizoRival(hechizoActualRival);
        setGanadorRonda(ganador);
        setResultadoRonda("Los hechizos se enfrentan…");
        setFaseRonda("lanzamiento");

        temporizadoresRef.current = [
            setTimeout(() => {
                setFaseRonda("choque");
            }, 800),

            setTimeout(() => {
                setFaseRonda("impacto");
            }, 1100),

            setTimeout(() => {
                if (ganador === "empate") {
                    setResultadoRonda("Empate · Sin daño");
                } else if (ganador === "jugador") {
                    const vidasRestantesRival = Math.max(
                        0,
                        vidasRival - hechizoActualJugador.danio
                    );

                    setVidasRival(vidasRestantesRival);

                    setResultadoRonda(
                        "Ganas la ronda · " +
                        rival.nombre +
                        " recibe " +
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
                        " gana la ronda · Recibes " +
                        hechizoActualRival.danio +
                        " de daño"
                    );

                    if (vidasRestantesJugador === 0) {
                        sumarExperiencia(experienciaDerrota);
                    }
                }

                setFaseRonda("preparada");
                temporizadoresRef.current = [];
                rondaEnCursoRef.current = false;
            }, 1700)
        ];
    }

    function reiniciarDuelo() {
        cancelarSecuencia();

        setVidasJugador(personajeSeleccionado.vidas);
        setVidasRival(rival.vidas);
        setHechizoJugador(null);
        setHechizoRival(null);
        setResultadoRonda("");
        setGanadorRonda(null);
        setFaseRonda("preparada");
    }

    function salirDelDuelo(pantalla) {
        cancelarSecuencia();
        cambiarPantalla(pantalla);
    }

    let ambiente = "nublado";

    if (codigoClima === 0 || codigoClima === 1) {
        ambiente = "despejado";
    } else if (codigoClima >= 51) {
        ambiente = "mal-tiempo";
    }

    const hechizosDisponiblesJugador = [
        "ofensivo",
        "defensivo",
        "aturdidor"
    ]
        .map((tipo) =>
            hechizos.find(
                (hechizo) =>
                    hechizo.id === personajeSeleccionado.hechizos[tipo]
            )
        )
        .filter(Boolean);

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
                <div
                    className={`duelo__escenario duelo__escenario--${ambiente}`}
                >
                    <div className="duelo__luna" aria-hidden="true" />
                    <div className="duelo__suelo" aria-hidden="true" />

                    <div
                        className="duelo__estandarte duelo__estandarte--jugador"
                        data-casa={personajeSeleccionado.casa}
                        aria-hidden="true"
                    >
                        {personajeSeleccionado.emblemas?.[0] && (
                            <img
                                src={personajeSeleccionado.emblemas[0].imagen}
                                alt=""
                            />
                        )}
                    </div>

                    <div
                        className="duelo__estandarte duelo__estandarte--rival"
                        data-casa={rival.casa}
                        aria-hidden="true"
                    >
                        {rival.emblemas?.[0] && (
                            <img
                                src={rival.emblemas[0].imagen}
                                alt=""
                            />
                        )}
                    </div>

                    <div className="duelo__marcadores">
                        <div className="duelo__marcador">
                            <span className="duelo__etiqueta">
                                Tu duelista
                            </span>

                            <h2>{personajeSeleccionado.nombre}</h2>

                            <div className="duelo__salud">
                                <span
                                    className="duelo__corazon"
                                    role="img"
                                    aria-label={`${vidasJugador} vidas`}
                                >
                                    <svg
                                        viewBox="0 0 40 40"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M20 36C14 29 3 22 3 12
                                               C3 1 15 1 20 10
                                               C25 1 37 1 37 12
                                               C37 22 26 29 20 36Z"
                                        />
                                    </svg>

                                    <strong>{vidasJugador}</strong>
                                </span>

                                <progress
                                    className="duelo__barra-vidas"
                                    value={vidasJugador}
                                    max={personajeSeleccionado.vidas}
                                    aria-label="Vidas de tu personaje"
                                />
                            </div>
                        </div>

                        <div className="duelo__marcador duelo__marcador--rival">
                            <span className="duelo__etiqueta">
                                Rival
                            </span>

                            <h2>{rival.nombre}</h2>

                            <div className="duelo__salud">
                                <span
                                    className="duelo__corazon"
                                    role="img"
                                    aria-label={`${vidasRival} vidas`}
                                >
                                    <svg
                                        viewBox="0 0 40 40"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M20 36C14 29 3 22 3 12
                                               C3 1 15 1 20 10
                                               C25 1 37 1 37 12
                                               C37 22 26 29 20 36Z"
                                        />
                                    </svg>

                                    <strong>{vidasRival}</strong>
                                </span>

                                <progress
                                    className="duelo__barra-vidas"
                                    value={vidasRival}
                                    max={rival.vidas}
                                    aria-label="Vidas del rival"
                                />
                            </div>
                        </div>
                    </div>

                    <p className="duelo__clima">
                        {ambiente === "despejado"
                            ? "Cielo despejado"
                            : ambiente === "mal-tiempo"
                                ? "Mal tiempo"
                                : "Cielo nublado"}

                        <span>
                            {errorClima
                                ? "Ambiente predeterminado"
                                : codigoClima === null
                                    ? "Consultando el tiempo…"
                                    : "Ambiente de Bilbao"}
                        </span>
                    </p>

                    <div className="duelo__personaje duelo__personaje--jugador">
                        {hechizoJugador && animando && (
                            <div className="duelo__bocadillo">
                                ¡{hechizoJugador.nombre}!
                            </div>
                        )}

                        <img
                            src={personajeSeleccionado.imagen}
                            alt={personajeSeleccionado.nombre}
                        />
                    </div>

                    <div className="duelo__personaje duelo__personaje--rival">
                        {hechizoRival && animando && (
                            <div className="duelo__bocadillo">
                                ¡{hechizoRival.nombre}!
                            </div>
                        )}

                        <img
                            src={rival.imagen}
                            alt={rival.nombre}
                        />
                    </div>

                    {animando && hechizoJugador && hechizoRival && (
                        <div
                            className={`duelo__magia duelo__magia--${faseRonda}`}
                            data-ganador={ganadorRonda}
                            aria-hidden="true"
                        >
                            <div
                                className="duelo__proyectil duelo__proyectil--jugador"
                                style={{
                                    "--color-magia": hechizoJugador.color
                                }}
                            />

                            <div
                                className="duelo__proyectil duelo__proyectil--rival"
                                style={{
                                    "--color-magia": hechizoRival.color
                                }}
                            />

                            <div className="duelo__choque" />
                        </div>
                    )}

                    <div
                        className="duelo__notificacion"
                        role="status"
                        aria-live="polite"
                        aria-atomic="true"
                    >
                        {resultadoRonda || "Elige tu hechizo para comenzar."}
                    </div>

                    {dueloTerminado && (
                        <div className="duelo__final">
                            <div className="duelo__resultado">
                                <span className="duelo__etiqueta">
                                    Duelo terminado
                                </span>

                                <h2>
                                    {vidasRival <= 0
                                        ? "Has ganado el duelo"
                                        : rival.nombre + " gana el duelo"}
                                </h2>

                                <p>
                                    +{vidasRival <= 0
                                        ? experienciaVictoria
                                        : experienciaDerrota} PX
                                </p>

                                <button
                                    type="button"
                                    onClick={reiniciarDuelo}
                                >
                                    Jugar la revancha
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="duelo__controles">
                    <h2>Tus hechizos</h2>

                    <div className="duelo__hechizos">
                        {hechizosDisponiblesJugador.map((hechizo) => (
                            <button
                                key={hechizo.id}
                                className="duelo__hechizo"
                                style={{
                                    "--color-hechizo": hechizo.color
                                }}
                                type="button"
                                onClick={() => jugarRonda(hechizo.tipo)}
                                disabled={dueloTerminado || animando}
                            >
                                <img
                                    src={hechizo.imagen}
                                    alt=""
                                />

                                <span>
                                    <strong>{hechizo.nombre}</strong>

                                    <small>
                                        {hechizo.tipo} · Daño {hechizo.danio}
                                    </small>
                                </span>
                            </button>
                        ))}
                    </div>

                    <p className="duelo__reglas">
                        Defensivo vence a ofensivo · Aturdidor vence a
                        defensivo · Ofensivo vence a aturdidor
                    </p>

                    <a
                        className="duelo__fuente"
                        href="https://open-meteo.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Datos meteorológicos: Open-Meteo
                    </a>
                </div>
            </section>
        </main>
    );
}

export default Duelo;