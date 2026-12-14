import { useState } from "react";

import personajes from "../../data/personajes.json";
import TarjetaPersonaje from "../../components/TarjetaPersonaje/TarjetaPersonaje";

import "./SeleccionPersonaje.css";

/*
Esta página permite buscar personajes por nombre y filtrar por casa.
Los resultados se muestran ordenados alfabéticamente. El personaje
elegido se guarda en App mediante las props y permite acceder al duelo.

*/

function SeleccionPersonaje({
    cambiarPantalla,
    personajeSeleccionado,
    seleccionarPersonaje
}) {
    // 1. Guardar la búsqueda y la casa seleccionada.
    const [busqueda, setBusqueda] = useState("");
    const [casaSeleccionada, setCasaSeleccionada] = useState("");

    // 2. Filtrar los personajes según ambos criterios.
    const busquedaNormalizada = busqueda.toLowerCase();
    const personajesFiltrados = personajes.filter((personaje) => {
        const coincideNombre = personaje.nombre
            .toLowerCase()
            .includes(busquedaNormalizada);

        // Una selección vacía acepta todas las casas.
        // "sin-casa" acepta un campo casa nulo o ausente.
        const coincideCasa =
            casaSeleccionada === "" ||
            (casaSeleccionada === "sin-casa"
                ? personaje.casa == null
                : personaje.casa === casaSeleccionada);

        return coincideNombre && coincideCasa;
    });

    // 3. Ordenar una copia de los resultados según el alfabeto español.
    const personajesOrdenados = [...personajesFiltrados].sort(
        (personajeA, personajeB) =>
            personajeA.nombre.localeCompare(personajeB.nombre, "es")
    );

    return (
        <main className="seleccion">
            <h1>Elige a tu mago o bruja</h1>
            <p>Empuña la varita, acepta el desafío y demuestra tu magia.</p>

            <button
                className="seleccion__volver"
                type="button"
                onClick={() => cambiarPantalla("inicio")}
            >
                ← Volver al inicio
            </button>

            {/* 4. Mostrar la elección actual y permitir empezar el duelo. */}
            {personajeSeleccionado && (
                <div className="seleccion__confirmacion">
                    <div>
                        <span className="seleccion__etiqueta">
                            Tu duelista
                        </span>

                        <p>{personajeSeleccionado.nombre}</p>
                    </div>

                    <button
                        className="seleccion__empezar"
                        type="button"
                        onClick={() => cambiarPantalla("duelo")}
                    >
                        Empezar duelo
                    </button>
                </div>
            )}

            {/* 5. Mostrar los controles de búsqueda y filtro. */}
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

            {/* 6. Mostrar los resultados mediante TarjetaPersonaje. */}
            {personajesOrdenados.length === 0 && (
                <p className="seleccion__sin-resultados">
                    No se han encontrado personajes.
                </p>
            )}

            <ul className="seleccion__lista">
                {personajesOrdenados.map((personaje) => (
                    <li key={personaje.id}>
                        <TarjetaPersonaje
                            personaje={personaje}
                            seleccionada={
                                personajeSeleccionado?.id === personaje.id
                            }
                            seleccionarPersonaje={seleccionarPersonaje}
                        />
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default SeleccionPersonaje;