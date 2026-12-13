import hechizos from "../data/hechizos.json";

function LibroHechizos({ cambiarPantalla }) {
    return (
        <main>
            <h1>Libro de hechizos</h1>

            <button
                type="button"
                onClick={() => cambiarPantalla("inicio")}
            >
                Volver al inicio
            </button>

            <ul>
                {hechizos.map((hechizo) => (
                    <li key={hechizo.id}>
                        <h2>{hechizo.nombre} </h2>
                        <p>Tipo: {hechizo.tipo}</p>
                        <p>{hechizo.descripcion}</p>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default LibroHechizos;