import "./ControlesDuelo.css";

/*
Muestra los tres hechizos como botones con imagen y nombre.
La lógica de la ronda permanece en useDuelo.
*/

function ControlesDuelo({ hechizos, jugarRonda, bloqueado }) {
    return (
        <div className="duelo__controles">
            <div className="duelo__hechizos">
                {hechizos.map((hechizo) => (
                    <button
                        className="duelo__hechizo"
                        key={hechizo.id}
                        type="button"
                        style={{ "--color-hechizo": hechizo.color }}
                        onClick={() => jugarRonda(hechizo.tipo)}
                        disabled={bloqueado}
                        aria-label={`Lanzar ${hechizo.nombre}`}
                    >
                        <img src={hechizo.imagen} alt="" />

                        <span>{hechizo.nombre}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default ControlesDuelo;