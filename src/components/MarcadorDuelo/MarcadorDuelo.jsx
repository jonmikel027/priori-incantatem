import "./MarcadorDuelo.css";

/*
Muestra el nombre y las vidas de un participante.

1. Identificar si representa al jugador o al rival.
2. Mostrar las vidas actuales dentro del corazón.
3. Representar las vidas actuales respecto al máximo.
*/

function MarcadorDuelo({ personaje, vidas, esRival = false }) {
    return (
        <div
            className={`duelo__marcador ${esRival ? "duelo__marcador--rival" : ""
                }`}
        >
            {/* 1. Identificar al participante. */}
            <span className="duelo__etiqueta">
                {esRival ? "Rival" : "Tu duelista"}
            </span>

            <h2>{personaje.nombre}</h2>

            <div className="duelo__salud">
                {/* 2. Mostrar las vidas actuales. */}
                <span
                    className="duelo__corazon"
                    role="img"
                    aria-label={`${vidas} vidas`}
                >
                    <svg viewBox="0 0 40 40" aria-hidden="true">
                        <path
                            d="M20 36C14 29 3 22 3 12
                               C3 1 15 1 20 10
                               C25 1 37 1 37 12
                               C37 22 26 29 20 36Z"
                        />
                    </svg>

                    <strong>{vidas}</strong>
                </span>

                {/* 3. Comparar las vidas actuales con las máximas. */}
                <progress
                    className="duelo__barra-vidas"
                    value={vidas}
                    max={personaje.vidas}
                    aria-label={`Vidas de ${personaje.nombre}`}
                />
            </div>
        </div>
    );
}

export default MarcadorDuelo;