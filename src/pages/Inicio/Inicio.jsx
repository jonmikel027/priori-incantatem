import "./Inicio.css";

function Inicio({ cambiarPantalla, experiencia }) {
    return (
        <main className="inicio">
            <h1>Expelliarmus</h1>
            <p>Bienvenidos a la arena de duelos mágicos.</p>

            <p className="inicio__experiencia">
                <span>Experiencia acumulada</span>
                <strong>{experiencia} PX</strong>
            </p>

            <div className="inicio_acciones">
                <button
                    type="button"
                    onClick={() => cambiarPantalla("seleccion")}
                    className="inicio__boton inicio__boton--principal"
                >
                    Empezar un duelo
                </button>

                <button
                    type="button"
                    onClick={() => cambiarPantalla("hechizos")}
                    className="inicio__boton"
                >
                    Libro de hechizos
                </button>
            </div>
        </main>
    );
}

export default Inicio;