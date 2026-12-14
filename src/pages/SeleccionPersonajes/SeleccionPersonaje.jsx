import { useState } from "react";
import personajes from "../../data/personajes.json";
import "./SeleccionPersonaje.css";

function SeleccionPersonaje({
    cambiarPantalla,
    personajeSeleccionado,
    seleccionarPersonaje
}) {
    const [busqueda, setBusqueda] = useState("");
    const [casaSeleccionada, setCasaSeleccionada] = useState("");

    const personajesFiltrados = personajes.filter((personaje) => {
        const coincideNombre = personaje.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideCasa =
            casaSeleccionada === "" ||
            (casaSeleccionada === "sin-casa"
                ? personaje.casa == null
                : personaje.casa === casaSeleccionada);

        return coincideNombre && coincideCasa;
    });

    const personajesOrdenados = [...personajesFiltrados].sort(
        (personajeA, personajeB) =>
            personajeA.nombre.localeCompare(personajeB.nombre, "es")
    );

    return (
        <main className="seleccion">
            <h1>Elige a tu mago o bruja</h1>
            <p>Empuña la varita, acepta el desafío y demuestra tu magia.</p>

            <button
                type="button"
                onClick={() => cambiarPantalla("inicio")}
            >
                Volver al inicio
            </button>

            {personajeSeleccionado && (
                <div>
                    <p>Has elegido a {personajeSeleccionado.nombre}</p>

                    <button
                        type="button"
                        onClick={() => cambiarPantalla("duelo")}
                    >
                        Empezar duelo
                    </button>
                </div>
            )}

            <div className="seleccion__filtros">
                <div className="seleccion__campo">
                    <label htmlFor="buscar-personaje">
                        Buscar personaje
                    </label>

                    <input
                        id="buscar-personaje"
                        type="search"
                        value={busqueda}
                        onChange={(evento) =>
                            setBusqueda(evento.target.value)
                        }
                    />
                </div>

                <div className="seleccion__campo">
                    <label htmlFor="filtrar-casa">Casa</label>

                    <select
                        id="filtrar-casa"
                        value={casaSeleccionada}
                        onChange={(evento) =>
                            setCasaSeleccionada(evento.target.value)
                        }
                    >
                        <option value="">Todas las casas</option>
                        <option value="Gryffindor">Gryffindor</option>
                        <option value="Slytherin">Slytherin</option>
                        <option value="Ravenclaw">Ravenclaw</option>
                        <option value="Hufflepuff">Hufflepuff</option>
                        <option value="sin-casa">
                            Sin casa de Hogwarts
                        </option>
                    </select>
                </div>
            </div>

            {personajesFiltrados.length === 0 && (
                <p>No se han encontrado personajes.</p>
            )}

            <ul className="seleccion__lista">
                {personajesOrdenados.map((personaje) => (
                    <li
                        key={personaje.id}
                        className={`seleccion__tarjeta ${personajeSeleccionado?.id === personaje.id
                            ? "seleccion__tarjeta--seleccionada"
                            : ""
                            }`}
                    >
                        <div className="seleccion__retrato">
                            <img
                                className="seleccion__foto"
                                src={personaje.imagen}
                                alt={personaje.nombre}
                            />

                            <span className="seleccion__distintivo">
                                {personaje.casa ?? "Otra escuela / Casa desconocida"}
                            </span>
                        </div>

                        <h2>{personaje.nombre}</h2>

                        <button
                            className="seleccion__elegir"
                            aria-pressed={
                                personajeSeleccionado?.id === personaje.id
                            }
                            type="button"
                            onClick={() => seleccionarPersonaje(personaje)}
                        >
                            Elegir
                        </button>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default SeleccionPersonaje;