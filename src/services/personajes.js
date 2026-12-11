async function obtenerPersonajes() {

    const respuestaAPI = await fetch(
        "https://hp-api.onrender.com/api/characters"
    );

    if (!respuestaAPI.ok) {
        throw new Error("No se han podido cargar los personajes.");
    }

    const personajes = await respuestaAPI.json();

    return personajes;
}

export { obtenerPersonajes };