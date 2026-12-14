import { useState, useEffect, useRef } from "react";

import personajes from "../data/personajes.json";
import hechizos from "../data/hechizos.json";

/*
Gestiona el combate y su secuencia de animación.

1. Elegir el rival y preparar los estados.
2. Obtener los hechizos disponibles y los datos derivados.
3. Gestionar los temporizadores y su limpieza.
4. Buscar hechizos y determinar el ganador de una ronda.
5. Aplicar el daño, comunicar el resultado y conceder experiencia.
6. Iniciar y coordinar la secuencia de una ronda.
7. Reiniciar el duelo conservando al mismo rival.
8. Devolver los datos y acciones que necesitan los componentes.

Los componentes muestran estos datos y llaman a las acciones.
El hook no contiene JSX ni estilos.
*/

// Opciones disponibles para los botones y la elección del rival.
const TIPOS_HECHIZO = ["ofensivo", "defensivo", "aturdidor"];

// Tiempos acumulados desde que comienza la ronda, en milisegundos.
// Deben mantenerse coordinados con las animaciones del CSS.
const TIEMPOS_RONDA = {
    choque: 800,
    impacto: 1100,
    resultado: 1700
};

function useDuelo(personajeSeleccionado, sumarExperiencia) {
    // ============================================================
    // 1. PARTICIPANTES Y ESTADOS DEL COMBATE
    // ============================================================

    // La función inicializadora conserva el rival entre renderizados.
    const [rival] = useState(() => {
        const rivalesDisponibles = personajes.filter(
            (personaje) => personaje.id !== personajeSeleccionado.id
        );

        const indiceAleatorio = Math.floor(
            Math.random() * rivalesDisponibles.length
        );

        return rivalesDisponibles[indiceAleatorio];
    });

    const [vidasJugador, setVidasJugador] = useState(
        personajeSeleccionado.vidas
    );
    const [vidasRival, setVidasRival] = useState(rival.vidas);

    const [hechizoJugador, setHechizoJugador] = useState(null);
    const [hechizoRival, setHechizoRival] = useState(null);

    const [faseRonda, setFaseRonda] = useState("preparada");
    const [ganadorRonda, setGanadorRonda] = useState(null);
    const [resultadoRonda, setResultadoRonda] = useState("");

    // Las refs permiten bloquear inmediatamente nuevas pulsaciones
    // y conservar los temporizadores sin provocar renderizados.
    const rondaEnCursoRef = useRef(false);
    const temporizadoresRef = useRef([]);

    // ============================================================
    // 2. HECHIZOS DISPONIBLES Y DATOS DERIVADOS
    // ============================================================

    const hechizosJugador = TIPOS_HECHIZO
        .map((tipo) =>
            hechizos.find(
                (hechizo) =>
                    hechizo.id === personajeSeleccionado.hechizos[tipo]
            )
        )
        .filter(Boolean);

    const dueloTerminado = vidasJugador <= 0 || vidasRival <= 0;
    const animando = faseRonda !== "preparada";
    const jugadorGanador = dueloTerminado && vidasRival <= 0;

    const experienciaVictoria = rival.experiencia;
    const experienciaDerrota = Math.floor(rival.experiencia * 0.25);

    // Este valor sirve para mostrar la recompensa.
    // La experiencia se concede únicamente al resolver la última ronda.
    const experienciaGanada = dueloTerminado
        ? jugadorGanador
            ? experienciaVictoria
            : experienciaDerrota
        : 0;

    // ============================================================
    // 3. TEMPORIZADORES Y LIMPIEZA
    // ============================================================

    // Cancelar los eventos pendientes si se desmonta la pantalla.
    useEffect(() => {
        const temporizadores = temporizadoresRef.current;

        return () => {
            temporizadores.forEach(clearTimeout);
        };
    }, []);

    function cancelarSecuencia() {
        temporizadoresRef.current.forEach(clearTimeout);
        temporizadoresRef.current.length = 0;
        rondaEnCursoRef.current = false;
    }

    // ============================================================
    // 4. BÚSQUEDA DE HECHIZOS Y REGLAS DE LA RONDA
    // ============================================================

    function obtenerHechizo(personaje, tipo) {
        const idHechizo = personaje.hechizos[tipo];

        return hechizos.find(
            (hechizo) => hechizo.id === idHechizo
        );
    }

    function obtenerGanador(tipoJugador, tipoRival) {
        if (tipoJugador === tipoRival) {
            return "empate";
        }

        const ganaJugador =
            (tipoJugador === "defensivo" && tipoRival === "ofensivo") ||
            (tipoJugador === "aturdidor" && tipoRival === "defensivo") ||
            (tipoJugador === "ofensivo" && tipoRival === "aturdidor");

        return ganaJugador ? "jugador" : "rival";
    }

    // ============================================================
    // 5. DAÑO, RESULTADO Y EXPERIENCIA
    // ============================================================

    function resolverRonda(
        ganador,
        hechizoActualJugador,
        hechizoActualRival
    ) {
        if (ganador === "empate") {
            setResultadoRonda("Empate · Sin daño");
            return;
        }

        if (ganador === "jugador") {
            const danio = hechizoActualJugador.danio;

            const vidasRestantes = Math.max(
                0,
                vidasRival - danio
            );

            setVidasRival(vidasRestantes);

            setResultadoRonda(
                `Ganas la ronda · ${rival.nombre} recibe ${danio} de daño`
            );

            if (vidasRestantes === 0) {
                sumarExperiencia(experienciaVictoria);
            }

            return;
        }

        const danio = hechizoActualRival.danio;

        const vidasRestantes = Math.max(
            0,
            vidasJugador - danio
        );

        setVidasJugador(vidasRestantes);

        setResultadoRonda(
            `${rival.nombre} gana la ronda · Recibes ${danio} de daño`
        );

        if (vidasRestantes === 0) {
            sumarExperiencia(experienciaDerrota);
        }
    }

    // ============================================================
    // 6. ELECCIÓN Y SECUENCIA DE UNA RONDA
    // ============================================================

    function jugarRonda(tipoHechizo) {
        // Evitar rondas simultáneas o continuar un duelo terminado.
        if (dueloTerminado || rondaEnCursoRef.current) {
            return;
        }

        const hechizoActualJugador = obtenerHechizo(
            personajeSeleccionado,
            tipoHechizo
        );

        const indiceAleatorio = Math.floor(
            Math.random() * TIPOS_HECHIZO.length
        );

        const tipoRival = TIPOS_HECHIZO[indiceAleatorio];

        const hechizoActualRival = obtenerHechizo(
            rival,
            tipoRival
        );

        // No iniciar la secuencia si falta un hechizo en el catálogo.
        if (!hechizoActualJugador || !hechizoActualRival) {
            setResultadoRonda(
                "No se ha encontrado uno de los hechizos asignados."
            );
            return;
        }

        const ganador = obtenerGanador(tipoHechizo, tipoRival);

        rondaEnCursoRef.current = true;

        setHechizoJugador(hechizoActualJugador);
        setHechizoRival(hechizoActualRival);
        setGanadorRonda(ganador);
        setResultadoRonda("Los hechizos se enfrentan…");
        setFaseRonda("lanzamiento");

        // Mantener el mismo array permite que la limpieza del efecto
        // siempre tenga acceso a los temporizadores actuales.
        temporizadoresRef.current.push(
            setTimeout(() => {
                setFaseRonda("choque");
            }, TIEMPOS_RONDA.choque),

            setTimeout(() => {
                setFaseRonda("impacto");
            }, TIEMPOS_RONDA.impacto),

            setTimeout(() => {
                resolverRonda(
                    ganador,
                    hechizoActualJugador,
                    hechizoActualRival
                );

                setFaseRonda("preparada");
                temporizadoresRef.current.length = 0;
                rondaEnCursoRef.current = false;
            }, TIEMPOS_RONDA.resultado)
        );
    }

    // ============================================================
    // 7. REVANCHA
    // ============================================================

    function reiniciarDuelo() {
        cancelarSecuencia();

        setVidasJugador(personajeSeleccionado.vidas);
        setVidasRival(rival.vidas);

        setHechizoJugador(null);
        setHechizoRival(null);

        setFaseRonda("preparada");
        setGanadorRonda(null);
        setResultadoRonda("");
    }

    // ============================================================
    // 8. DATOS Y ACCIONES DISPONIBLES PARA LA PANTALLA
    // ============================================================

    return {
        // Participantes y vidas.
        rival,
        vidasJugador,
        vidasRival,

        // Hechizos disponibles y utilizados.
        hechizosJugador,
        hechizoJugador,
        hechizoRival,

        // Animación y resultado.
        faseRonda,
        ganadorRonda,
        resultadoRonda,
        animando,
        dueloTerminado,
        jugadorGanador,

        // Recompensas.
        experienciaVictoria,
        experienciaDerrota,
        experienciaGanada,

        // Acciones.
        jugarRonda,
        reiniciarDuelo,
        cancelarSecuencia
    };
}

export default useDuelo;