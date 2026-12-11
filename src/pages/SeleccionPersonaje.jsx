import { useState, useEffect } from "react";
import { obtenerPersonajes } from "../services/personajes";

function SeleccionPersonaje({ cambiarPantalla }) {

    const [personajes, setPersonajes] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        async function cargarPersonajes() {
            try {
                const personajesAPI = await obtenerPersonajes();
                setPersonajes(personajesAPI);
            } catch (error) {
                setError(error.message);
            }
        }

        cargarPersonajes();
    }, []);

    return (
        <main>
            <h1>Elige a tu mago o bruja</h1>
            <p>Empuña la varita, acepta el desafío y demuestra tu magia.</p>

            <button type="button" onClick={() => cambiarPantalla("inicio")}>
                Volver al inicio
            </button>

            {error &&
                <p>{error}</p>}

            <ul>
                {personajes.map((personaje) => (
                    <li key={personaje.id}>
                        <img
                            src={personaje.image}
                            alt={personaje.name}
                            width="120"
                        />
                        <h2>{personaje.name}</h2>
                    </li>
                ))}
            </ul>

        </main>
    );
}

export default SeleccionPersonaje;