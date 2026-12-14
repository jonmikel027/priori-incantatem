import "./ControlesDuelo.css";

/*
Muestra los hechizos disponibles y permite elegir uno.

1. Recorrer los hechizos asignados al personaje.
2. Enviar el tipo elegido a la función jugarRonda.
3. Bloquear los botones mientras se anima o termina el duelo.
*/

function ControlesDuelo({ hechizos, jugarRonda, bloqueado }) {
    return (
        <div className="duelo__controles">
            <h2>Tus hechizos</h2>

            {/* 1. Mostrar los hechizos disponibles. */}
            <div className="duelo__hechizos">
                {hechizos.map((hechizo) => (
                    <button
                        className="duelo__hechizo"
                        key={hechizo.id}
                        type="button"
                        style={{ "--color-hechizo": hechizo.color }}
                        onClick={() => jugarRonda(hechizo.tipo)}
                        disabled={bloqueado}
                    >
                        <img src={hechizo.imagen} alt="" />

                        <span>
                            <strong>{hechizo.nombre}</strong>

                            <small>
                                {hechizo.tipo} · Daño {hechizo.danio}
                            </small>
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default ControlesDuelo;