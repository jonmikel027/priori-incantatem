async function obtenerClima() {

    const respuestaAPI = await fetch("https://api.open-meteo.com/v1/forecast?latitude=43.26&longitude=-2.93&current=weather_code");

    if (!respuestaAPI.ok) {
        const detalle = await respuestaAPI.text();

        throw new Error(
            `Error HTTP ${respuestaAPI.status}: ${detalle}`
        );
    }

    const datosClima = await respuestaAPI.json();

    return datosClima.current.weather_code;

}

export { obtenerClima };