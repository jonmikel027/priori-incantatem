import "./ResultadoDuelo.css";

/*
Presenta los resultados del combate.

1. Mostrar una notificación mientras el duelo continúa.
2. Mostrar el ganador y la experiencia al terminar.
3. Permitir revancha, volver al inicio o cambiar personaje.

Los resultados y la experiencia se calculan en useDuelo.
Este componente únicamente los muestra.
*/

function ResultadoDuelo({
    resultadoRonda,
    dueloTerminado,
    jugadorGanador,
    rival,
    experienciaGanada,
    reiniciarDuelo,
    cambiarPantalla
}) {
    // 1. Mostrar el mensaje de la ronda actual.
    if (!dueloTerminado) {
        return (
            <div
                className="duelo__notificacion"
                role="status"
                aria-live="polite"
                aria-atomic="true"
            >
                {resultadoRonda || "Elige tu hechizo para comenzar."}
            </div>
        );
    }

    return (
        <div className="duelo__final">
            <div className="duelo__resultado">
                {/* 2. Mostrar el resultado final y la recompensa. */}
                <div role="status" aria-live="polite">
                    <span className="duelo__etiqueta">
                        Duelo terminado
                    </span>

                    <h2>
                        {jugadorGanador
                            ? "Has ganado el duelo"
                            : `${rival.nombre} gana el duelo`}
                    </h2>

                    <p>+{experienciaGanada} PX</p>
                </div>

                {/* 3. Ofrecer las acciones para continuar. */}
                <div className="duelo__acciones-resultado">
                    <button
                        type="button"
                        onClick={reiniciarDuelo}
                    >
                        Jugar la revancha
                    </button>

                    <button
                        type="button"
                        onClick={() => cambiarPantalla("seleccion")}
                    >
                        Cambiar personaje
                    </button>

                    <button
                        type="button"
                        onClick={() => cambiarPantalla("inicio")}
                    >
                        Volver al inicio
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ResultadoDuelo;