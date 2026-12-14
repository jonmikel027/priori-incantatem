import hechizos from "../../data/hechizos.json";
import "./LibroHechizos.css";

function LibroHechizos({ cambiarPantalla }) {
    return (
        <main className="libro">
            <div className="libro__contenido">
                <header className="libro__cabecera">
                    <div>
                        <span className="libro__etiqueta">
                            Conocimiento mágico
                        </span>

                        <h1>Libro de hechizos</h1>

                        <p>
                            Conoce tus hechizos antes de entrar en la arena.
                        </p>
                    </div>

                    <button
                        className="libro__volver"
                        type="button"
                        onClick={() => cambiarPantalla("inicio")}
                    >
                        ← Volver al inicio
                    </button>
                </header>

                <ul className="libro__lista">
                    {hechizos.map((hechizo) => (
                        <li
                            className="libro__hechizo"
                            key={hechizo.id}
                            style={{ "--color-hechizo": hechizo.color }}
                        >
                            <div className="libro__medallon">
                                <img
                                    src={hechizo.imagen}
                                    alt=""
                                />
                            </div>

                            <span className="libro__tipo">
                                {hechizo.tipo}
                            </span>

                            <h2>{hechizo.nombre}</h2>

                            <p className="libro__descripcion">
                                {hechizo.descripcion}
                            </p>

                            <div
                                className="libro__danio"
                                aria-label={`Daño: ${hechizo.danio}`}
                                title={`Daño: ${hechizo.danio}`}
                            >
                                {hechizo.danio}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
}

export default LibroHechizos;