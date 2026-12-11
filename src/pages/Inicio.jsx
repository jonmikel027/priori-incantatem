function Inicio({ cambiarPantalla }) {
    return (
        <main>
            <h1>Expelliarmus</h1>
            <p>Prepara tu varita y demuestra tu habilidad en un duelo.</p>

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