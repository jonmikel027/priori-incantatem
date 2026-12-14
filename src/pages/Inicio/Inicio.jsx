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

            <div className="inicio__acciones">
                <button
                    className="inicio__boton inicio__boton--principal"
                    type="button"
                    onClick={() => cambiarPantalla("seleccion")}
                >
                    Empezar un duelo
                </button>

                <button
                    className="inicio__boton"
                    type="button"
                    onClick={() => cambiarPantalla("hechizos")}
                >
                    Libro de hechizos
                </button>
            </div>
        </main>
    );
}

export default Inicio;