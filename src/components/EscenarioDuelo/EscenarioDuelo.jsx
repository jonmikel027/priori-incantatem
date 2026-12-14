import FiguraDuelo from "../FiguraDuelo/FiguraDuelo";
import "./EscenarioDuelo.css";

/*
Dibuja el escenario y los efectos del combate.

1. Preparar los datos visuales de los participantes.
2. Mostrar el fondo y los estandartes.
3. Mostrar el estado de la consulta meteorológica.
4. Dibujar las figuras y sus bocadillos.
5. Mostrar los proyectiles según la fase de la ronda.
6. Incorporar los marcadores y resultados recibidos como children.
*/

function EscenarioDuelo({
    personajeSeleccionado,
    rival,
    ambiente,
    codigoClima,
    errorClima,
    hechizoJugador,
    hechizoRival,
    faseRonda,
    ganadorRonda,
    animando,
    children
}) {
    // 1. Preparar ambos lados para dibujarlos con la misma estructura.
    const participantes = [
        {
            lado: "jugador",
            personaje: personajeSeleccionado,
            hechizo: hechizoJugador,
            esRival: false
        },
        {
            lado: "rival",
            personaje: rival,
            hechizo: hechizoRival,
            esRival: true
        }
    ];

    const nombresAmbiente = {
        despejado: "Cielo despejado",
        nublado: "Cielo nublado",
        "mal-tiempo": "Mal tiempo"
    };

    return (
        <div
            className={`duelo__escenario duelo__escenario--${ambiente}`}
        >
            {/* 2. Mostrar el fondo y los estandartes. */}
            <div className="duelo__luna" aria-hidden="true" />
            <div className="duelo__suelo" aria-hidden="true" />

            {participantes.map(({ lado, personaje }) => (
                <div
                    className={`duelo__estandarte duelo__estandarte--${lado}`}
                    data-casa={personaje.casa}
                    key={lado}
                    aria-hidden="true"
                >
                    {personaje.emblemas?.[0] && (
                        <img
                            src={personaje.emblemas[0].imagen}
                            alt=""
                        />
                    )}
                </div>
            ))}

            {/* 3. Mostrar el ambiente y el estado de la consulta. */}
            <p className="duelo__clima">
                {nombresAmbiente[ambiente]}

                <span>
                    {errorClima
                        ? "Ambiente predeterminado"
                        : codigoClima === null
                            ? "Consultando el tiempo…"
                            : "Ambiente de Bilbao"}
                </span>
            </p>

            {/* 4. Dibujar las figuras y sus bocadillos. */}
            {participantes.map(
                ({ lado, personaje, hechizo, esRival }) => (
                    <div
                        className={`duelo__personaje duelo__personaje--${lado}`}
                        key={lado}
                    >
                        {animando && hechizo && (
                            <div className="duelo__bocadillo">
                                ¡{hechizo.nombre}!
                            </div>
                        )}

                        <FiguraDuelo
                            personaje={personaje}
                            esRival={esRival}
                        />
                    </div>
                )
            )}

            {/* 5. Mostrar los efectos de la ronda. */}
            {animando && hechizoJugador && hechizoRival && (
                <div
                    className={`duelo__magia duelo__magia--${faseRonda}`}
                    data-ganador={ganadorRonda}
                    aria-hidden="true"
                >
                    {participantes.map(({ lado, hechizo }) => (
                        <div
                            className={`duelo__proyectil duelo__proyectil--${lado}`}
                            style={{ "--color-magia": hechizo.color }}
                            key={lado}
                        />
                    ))}

                    <div className="duelo__choque" />
                </div>
            )}

            {/* 6. Incorporar marcadores y resultados. */}
            {children}
        </div>
    );
}

export default EscenarioDuelo;