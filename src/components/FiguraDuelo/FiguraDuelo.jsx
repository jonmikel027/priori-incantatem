import "./FiguraDuelo.css";

/*
Dibuja el cuerpo del duelista y coloca su retrato sobre la cabeza.

1. Definir los colores mediante la casa del personaje.
2. Dibujar botas, túnica, bufanda, brazos y varita.
3. Colocar la imagen de la cara.
4. Orientar al rival hacia el jugador sin invertir su retrato.
*/

function FiguraDuelo({ personaje, esRival = false }) {
    return (
        <div
            className={`figura-duelo ${esRival ? "figura-duelo--rival" : ""
                }`}
            data-casa={personaje.casa ?? "sin-casa"}
        >
            {/* 1 y 2. Cuerpo y detalles del vestuario. */}
            <svg
                className="figura-duelo__cuerpo"
                viewBox="0 0 180 260"
                aria-hidden="true"
            >
                {/* Sombra sobre el suelo. */}
                <ellipse
                    cx="88"
                    cy="252"
                    rx="61"
                    ry="6"
                    fill="#000"
                    opacity="0.25"
                />

                {/* Capa posterior. */}
                <path
                    d="M56 110Q36 151 29 230
                       Q53 244 77 236L116 235
                       Q139 241 150 232
                       Q128 163 119 111Z"
                    fill="#171f2b"
                    stroke="#536070"
                    strokeWidth="1.2"
                />

                {/* Piernas. */}
                <path
                    d="M66 207L64 243H84L94 207Z"
                    fill="#273140"
                />
                <path
                    d="M96 207L104 243H125L117 207Z"
                    fill="#222c39"
                />

                {/* Botas. */}
                <path
                    d="M64 234H84V251H53
                       Q50 244 63 241Z"
                    fill="#101620"
                    stroke="#586171"
                />
                <path
                    d="M104 234H124L127 241
                       Q139 244 136 251H104Z"
                    fill="#101620"
                    stroke="#586171"
                />

                {/* Cuello y camisa. */}
                <path
                    d="M77 88H100V114L89 126L76 112Z"
                    fill="#bba48c"
                />
                <path
                    d="M73 105L89 117L105 105
                       L112 151H66Z"
                    fill="#c7c5bd"
                />

                {/* Túnica principal. */}
                <path
                    d="M65 105L79 111L89 139
                       L101 111L114 105
                       Q124 117 126 145
                       L138 230
                       Q111 239 91 231
                       Q69 240 43 230
                       L52 147Q54 118 65 105Z"
                    fill="#303c4c"
                    stroke="#87909c"
                    strokeWidth="1.4"
                />

                {/* Parte sombreada de la túnica. */}
                <path
                    d="M101 111L89 139L93 231
                       Q113 239 138 230L126 145
                       Q124 117 114 105Z"
                    fill="#25303e"
                />

                {/* Solapas. */}
                <path
                    d="M65 105L79 111L89 139
                       L69 129L73 143L60 157Z"
                    fill="#465263"
                    stroke="#748091"
                />
                <path
                    d="M114 105L101 111L89 139
                       L109 129L106 143L120 155Z"
                    fill="#394657"
                    stroke="#748091"
                />

                {/* Pliegues y costura central. */}
                <path
                    d="M61 159L54 222
                       M76 160L70 226
                       M91 143V228
                       M109 159L121 224"
                    fill="none"
                    stroke="#697485"
                    strokeWidth="1"
                    opacity="0.65"
                />

                {/* Bufanda con los colores de la casa. */}
                <path
                    className="figura-duelo__tejido"
                    d="M75 103Q88 111 103 102
                       L105 113Q88 123 74 113Z"
                />
                <path
                    className="figura-duelo__tejido"
                    d="M78 114L89 117L85 207
                       L72 211Z"
                    stroke="#15202c"
                />

                <path
                    className="figura-duelo__franjas"
                    d="M77 135L88 137
                       M76 154L87 156
                       M75 173L86 175
                       M74 192L85 194"
                />

                {/* Flecos. */}
                <path
                    className="figura-duelo__flecos"
                    d="M73 208V215M77 207V214
                       M81 206V213M85 205V212"
                />

                {/* Broche de la capa. */}
                <circle
                    cx="106"
                    cy="121"
                    r="3"
                    fill="#c8ad76"
                    stroke="#ead6a6"
                />

                {/* Brazo izquierdo relajado. */}
                <path
                    d="M57 121Q45 143 43 174
                       L53 183L68 144"
                    fill="#303c4c"
                    stroke="#87909c"
                    strokeWidth="1.3"
                />

                {/* Puño y mano izquierda. */}
                <path
                    className="figura-duelo__tejido"
                    d="M43 171L55 175L53 184L42 180Z"
                />
                <path
                    d="M44 181L43 192
                       Q49 200 55 192L53 183Z"
                    fill="#bba48c"
                    stroke="#786959"
                />

                {/* Brazo que sostiene la varita. */}
                <path
                    d="M115 117L139 148L154 132
                       L166 143L145 174
                       Q139 181 131 173L106 145"
                    fill="#303c4c"
                    stroke="#87909c"
                    strokeWidth="1.4"
                />

                {/* Pliegue del codo. */}
                <path
                    d="M127 150L138 161L145 158"
                    fill="none"
                    stroke="#697485"
                    strokeWidth="1.4"
                />

                {/* Puño derecho. */}
                <path
                    className="figura-duelo__tejido"
                    d="M151 134L157 128L169 139L164 146Z"
                    stroke="#87909c"
                />

                {/* Mano derecha. */}
                <path
                    d="M158 129L163 121
                       Q168 118 172 123
                       L175 130L168 139Z"
                    fill="#c7b49c"
                    stroke="#786959"
                />

                {/* Varita y empuñadura. */}
                <path
                    d="M167 130L178 110"
                    fill="none"
                    stroke="#d7bb88"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                />
                <path
                    d="M166 132L170 125"
                    stroke="#796047"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                {/* Cabeza de fondo, cubierta por el retrato. */}
                <ellipse
                    cx="89"
                    cy="66"
                    rx="28"
                    ry="34"
                    fill="#bba48c"
                />
            </svg>

            {/* 3. Retrato del personaje sobre la cabeza. */}
            <img
                className="figura-duelo__cara"
                src={personaje.imagenCara}
                alt={personaje.nombre}
            />
        </div>
    );
}

export default FiguraDuelo;