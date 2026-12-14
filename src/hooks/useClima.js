import { useState, useEffect } from "react";
import { obtenerClima } from "../services/clima.js";

/*
Consulta el tiempo al entrar en la pantalla y lo traduce
a uno de los ambientes del escenario.
*/

function useClima() {
    // 1. Guardar el código meteorológico y el posible error.
    const [codigoClima, setCodigoClima] = useState(null);
    const [errorClima, setErrorClima] = useState("");

    // 2. Consultar la API y gestionar la salida de la pantalla.
    useEffect(() => {
        let activo = true;

        async function cargarClima() {
            try {
                const codigo = await obtenerClima();

                if (activo) {
                    setCodigoClima(codigo);
                }
            } catch (error) {
                if (activo) {
                    setErrorClima(error.message);
                }
            }
        }

        cargarClima();

        // Evitar actualizaciones si la pantalla ya se ha desmontado.
        return () => {
            activo = false;
        };
    }, []);

    // 3. Determinar el ambiente, usando nublado como predeterminado.
    let ambiente = "nublado";

    if (codigoClima === 0 || codigoClima === 1) {
        ambiente = "despejado";
    } else if (codigoClima >= 51) {
        ambiente = "mal-tiempo";
    }

    // 4. Devolver los datos que necesita la pantalla.
    return {
        codigoClima,
        errorClima,
        ambiente
    };
}

export default useClima;