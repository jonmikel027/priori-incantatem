import "./FiguraDuelo.css";

function FiguraDuelo({ personaje, esRival = false }) {
    return (
        <div
            className={`figura-duelo ${esRival ? "figura-duelo--rival" : ""
                }`}
        >
            <svg
                className="figura-duelo__cuerpo"
                viewBox="0 0 180 260"
                aria-hidden="true"
            >
                {/* Piernas */}
                <path
                    d="M66 220L60 253H86L92 220Z"
                    fill="#17202c"
                />
                <path
                    d="M100 220L106 253H133L121 220Z"
                    fill="#17202c"
                />

                {/* Túnica */}
                <path
                    d="M48 240L57 126Q63 102 89 102
                       Q115 102 123 126L141 240Z"
                    fill="#303847"
                    stroke="#87909c"
                    strokeWidth="1.5"
                />

                {/* Pliegues */}
                <path
                    d="M74 133L68 225M104 137L120 227"
                    fill="none"
                    stroke="#536071"
                    strokeWidth="2"
                />

                {/* Bufanda */}
                <path
                    d="M78 104H97L101 205L82 210Z"
                    fill="#8b4147"
                    stroke="#c8ad76"
                />

                {/* Brazo con varita */}
                <path
                    d="M111 119L139 152L155 135
                       L166 145L145 174Q139 182 131 173
                       L101 142Z"
                    fill="#303847"
                    stroke="#87909c"
                    strokeWidth="1.5"
                />

                {/* Mano */}
                <path
                    d="M154 135L161 126L172 128
                       L174 137L164 146Z"
                    fill="#c7b49c"
                />

                {/* Varita */}
                <path
                    d="M168 132L178 116"
                    stroke="#dfc18d"
                    strokeWidth="3"
                    strokeLinecap="round"
                />

                {/* Brazo izquierdo */}
                <path
                    d="M58 127L48 180L58 187L75 143"
                    fill="#303847"
                    stroke="#87909c"
                    strokeWidth="1.5"
                />

                {/* Cabeza de fondo */}
                <ellipse
                    cx="89"
                    cy="69"
                    rx="29"
                    ry="36"
                    fill="#c7b49c"
                />
            </svg>

            <img
                className="figura-duelo__cara"
                src={personaje.imagen}
                alt={personaje.nombre}
            />
        </div>
    );
}

export default FiguraDuelo;