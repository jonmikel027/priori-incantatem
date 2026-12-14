import hechizos from "../../data/hechizos.json";
import "./TarjetaPersonaje.css";

function TarjetaPersonaje({
    personaje,
    seleccionada,
    seleccionarPersonaje
}) {
    const tiposHechizo = ["ofensivo", "defensivo", "aturdidor"];

    const hechizosAsignados = tiposHechizo
        .map((tipo) =>
            hechizos.find(
                (hechizo) => hechizo.id === personaje.hechizos[tipo]
            )
        )
        .filter(Boolean);

    return (
        <article
            className={`tarjeta-personaje ${seleccionada ? "tarjeta-personaje--seleccionada" : ""
                }`}
            data-casa={personaje.casa ?? "sin-casa"}
        >
            <header className="tarjeta-personaje__cabecera">
                <h2>{personaje.nombre}</h2>
            </header>

            <div className="tarjeta-personaje__retrato">
                <img
                    className="tarjeta-personaje__foto"
                    src={personaje.imagen}
                    alt={personaje.nombre}
                />

                <div className="tarjeta-personaje__emblemas">
                    {(personaje.emblemas ?? []).map((emblema) => (
                        <img
                            className="tarjeta-personaje__emblema"
                            key={emblema.nombre}
                            src={emblema.imagen}
                            alt={emblema.nombre}
                            title={emblema.nombre}
                        />
                    ))}
                </div>

                <div className="tarjeta-personaje__hechizos">
                    {hechizosAsignados.map((hechizo) => (
                        <div
                            className="tarjeta-personaje__hechizo"
                            key={hechizo.id}
                            style={{ "--color-hechizo": hechizo.color }}
                            title={`${hechizo.nombre} · ${hechizo.tipo} · Daño: ${hechizo.danio}`}
                        >
                            <div className="tarjeta-personaje__medallon">
                                <img
                                    src={hechizo.imagen}
                                    alt=""
                                />
                            </div>

                            <span className="tarjeta-personaje__nombre-hechizo">
                                {hechizo.nombre}
                            </span>

                            <span className="tarjeta-personaje__tipo-hechizo">
                                {hechizo.tipo}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="tarjeta-personaje__estadisticas">
                <div
                    className="tarjeta-personaje__vidas"
                    role="img"
                    aria-label={`${personaje.vidas} vidas`}
                >
                    <svg viewBox="0 0 120 120" aria-hidden="true">
                        <circle
                            cx="60"
                            cy="55"
                            r="47"
                            fill="none"
                            stroke="#927b51"
                        />

                        <path
                            d="M60 94C50 82 18 64 18 38
                               C18 10 48 10 60 31
                               C72 10 102 10 102 38
                               C102 64 70 82 60 94Z"
                            fill="#64343e"
                            stroke="#d0b37a"
                            strokeWidth="3"
                        />

                        <path
                            d="M60 83C48 71 27 57 27 39
                               C27 20 47 19 60 43
                               C73 19 93 20 93 39
                               C93 57 72 71 60 83Z"
                            fill="none"
                            stroke="#92734e"
                        />
                    </svg>

                    <strong>{personaje.vidas}</strong>
                </div>

                <div className="tarjeta-personaje__experiencia">
                    <strong>{personaje.experiencia} PX</strong>
                    <span>Al vencer</span>
                </div>
            </div>

            <button
                className="tarjeta-personaje__elegir"
                aria-pressed={seleccionada}
                type="button"
                onClick={() => seleccionarPersonaje(personaje)}
            >
                {seleccionada ? "Personaje seleccionado" : "Elegir personaje"}
            </button>
        </article>
    );
}

export default TarjetaPersonaje;