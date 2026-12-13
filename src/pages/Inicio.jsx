function Inicio({ cambiarPantalla }) {
    return (
        <main>
            <h1>Expelliarmus</h1>
            <p>Bienvenidos a la arena de duelos mágicos.</p>

            <div>
                <button
                    type="button"
                    onClick={() => cambiarPantalla("seleccion")}
                >
                    Empezar un duelo
                </button>

                <button
                    type="button"
                    onClick={() => cambiarPantalla("hechizos")}>
                    Libro de hechizos
                </button>
            </div>
        </main>
    );
}

export default Inicio;