import personajes from "../data/personajes.json";
import { useState } from "react";

function SeleccionPersonaje({ cambiarPantalla, personajeSeleccionado, seleccionarPersonaje }) {

    const [busqueda, setBusqueda] = useState("");
    const [casaSeleccionada, setCasaSeleccionada] = useState("");

    const personajesFiltrados = personajes.filter((personaje) => {

        const coincideNombre = personaje.nombre.toLowerCase().includes(busqueda.toLowerCase());
        const coincideCasa =
            casaSeleccionada === "" ||
            (casaSeleccionada === "sin-casa"
                ? personaje.casa == null
                : personaje.casa === casaSeleccionada
            )

        return coincideNombre && coincideCasa
    });

    const personajesOrdenados = [...personajesFiltrados].sort((personajeA, personajeB) => personajeA.nombre.localeCompare(personajeB.nombre, "es"));

    return (
        <main>
            <h1>Elige a tu mago o bruja</h1>
            <p>Empuña la varita, acepta el desafío y demuestra tu magia.</p>

            <button type="button" onClick={() => cambiarPantalla("inicio")}>
                Volver al inicio
            </button>

            {personajeSeleccionado && (
                <div>
                    <p>Has elegido a {personajeSeleccionado.nombre} </p>

                    <button
                        type="button"
                        onClick={() => cambiarPantalla("duelo")}
                    >
                        Empezar duelo
                    </button>
                </div>
            )}

            <label htmlFor="buscar-personaje">Buscar personaje</label>
            <input
                id="buscar-personaje"
                type="search"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
            />

            <label htmlFor="filtrar-casa">Casa</label>
            <select
                id="filtrar-casa"
                value={casaSeleccionada}
                onChange={(evento) => setCasaSeleccionada(evento.target.value)}
            >
                <option value="">Todas las casas</option>
                <option value="Gryffindor">Gryffindor</option>
                <option value="Slytherin">Slytherin</option>
                <option value="Ravenclaw">Ravenclaw</option>
                <option value="Hufflepuff">Hufflepuff</option>
                <option value="sin-casa">Sin casa de Hogwarts</option>
            </select>

            {personajesFiltrados.length === 0 && (
                <p>No se han encontrado personajes.</p>
            )}

            <ul>
                {personajesOrdenados.map((personaje) => (
                    <li key={personaje.id}>
                        <img
                            src={personaje.imagen}
                            alt={personaje.nombre}
                            width="120"
                        />
                        <h2>{personaje.nombre}</h2>
                        <button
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