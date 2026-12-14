# Expelliarmus

Juego de duelos mágicos desarrollado con React y Vite como proyecto individual de BBK Bootcamp. El repositorio conserva el nombre inicial **Priori Incantatem**.

El jugador elige un personaje y se enfrenta a un rival aleatorio. Cada ronda utiliza una relación entre tres tipos de hechizo: ofensivo, defensivo y aturdidor. Los personajes tienen vidas y hechizos asignados. Al terminar el duelo, el jugador recibe experiencia que se conserva en el navegador.

**Autor:** Jon Mikel Arias.

> Documentación preparada el 14 de diciembre de 2026 a partir del desarrollo compartido. Falta contrastarla con el último código del repositorio y terminar de integrar algunos recursos gráficos.

## Funcionalidades

- Selección de personaje con búsqueda por nombre, filtro por casa y orden alfabético.
- Fichas con retrato, emblemas, vidas, experiencia que otorga el rival y hechizos asignados.
- Rival aleatorio diferente del personaje seleccionado.
- Combate por rondas con lanzamiento, choque e impacto de hechizos.
- Indicadores de vida y mensajes con el resultado de cada ronda y del duelo.
- Revancha contra el mismo rival, cambio de personaje y vuelta al inicio.
- Libro de hechizos con imagen, tipo, descripción y daño.
- Experiencia acumulada guardada mediante `localStorage`.
- Consulta del clima de Bilbao mediante Open-Meteo para ambientar el escenario.

## Cómo jugar

1. Pulsa **Empezar un duelo** desde el inicio.
2. Busca un personaje o filtra por su casa y pulsa **Elegir personaje**.
3. Pulsa **Empezar duelo**. La aplicación selecciona el rival.
4. Elige uno de los tres hechizos disponibles y espera a que termine la animación.
5. Continúa hasta que uno de los personajes llegue a cero vidas.

### Reglas

| Tu tipo | Gana frente a | Pierde frente a |
| --- | --- | --- |
| Ofensivo | Aturdidor | Defensivo |
| Defensivo | Ofensivo | Aturdidor |
| Aturdidor | Defensivo | Ofensivo |

Si ambos eligen el mismo tipo, la ronda termina en empate y nadie pierde vidas. En las demás rondas, el ganador aplica el daño de su hechizo. Las vidas nunca bajan de cero.

Los tipos son categorías de juego. Por ejemplo, la categoría `aturdidor` puede agrupar efectos de control, aunque el hechizo no aturda literalmente en la saga.

### Experiencia

- Victoria: el valor `experiencia` del rival.
- Derrota: el 25 % de ese valor, redondeado hacia abajo.

Ejemplo: un rival con `experiencia: 100` otorga 100 PX al vencerlo y 25 PX al perder. El campo del personaje expresa la recompensa que ofrece, mientras que la experiencia del jugador es un total independiente.

La experiencia permanece al recargar la página en el mismo navegador y origen. Borrar los datos del sitio elimina ese progreso. El desbloqueo de hechizos se plantea como una mejora futura.

## Tecnologías

React, JavaScript, Vite, HTML, CSS, JSON, Fetch API, `localStorage` y Git/GitHub.

Los hooks `useState` y `useEffect` gestionan el estado y los efectos. `useRef` mantiene el control de los temporizadores y evita que una ronda comience mientras otra sigue en curso. Los hooks propios `useDuelo` y `useClima` separan esa lógica de la interfaz.

## Requisitos del proyecto

| Requisito del enunciado | Aplicación en el proyecto |
| --- | --- |
| Mínimo dos hooks: `useState` y `useEffect` | Estados de pantallas, filtros y combate; consulta del clima y persistencia de experiencia. |
| `localStorage` | Experiencia acumulada del jugador entre sesiones del mismo navegador. |
| Mínimo cinco componentes funcionales con responsabilidades claras | Entre otros: `Inicio`, `SeleccionPersonaje`, `TarjetaPersonaje`, `LibroHechizos`, `Duelo` y `FiguraDuelo`. |
| API, opcional | Open-Meteo para ambientar el escenario según el clima de Bilbao. |

## Instalación y ejecución

Necesitas Node.js y npm. Comprueba los requisitos de la versión de Vite instalada en `package.json`.

```bash
git clone https://github.com/jonmikel027/priori-incantatem.git
cd priori-incantatem
npm install
npm run dev
```

Abre la dirección que indique Vite en la terminal.

Comandos habituales del proyecto Vite, pendientes de contrastar con el `package.json` final:

```bash
npm run build
npm run preview
npm run lint
```

## Organización

| Ubicación | Responsabilidad |
| --- | --- |
| `src/App.jsx` | Pantalla activa, personaje seleccionado y experiencia del jugador. |
| `src/pages/Inicio/` | Accesos principales y experiencia acumulada. |
| `src/pages/SeleccionPersonajes/` | Búsqueda, filtro y selección. El nombre definitivo de esta carpeta debe contrastarse con el repositorio. |
| `src/pages/LibroHechizos/` | Catálogo de hechizos. |
| `src/pages/Duelo/` | Composición de la pantalla de combate. |
| `src/components/TarjetaPersonaje/` | Ficha visual de un personaje. |
| `src/components/FiguraDuelo/` | Figura del duelista y retrato de su cara. |
| `src/components/MarcadorDuelo/` | Nombre y vidas. |
| `src/components/EscenarioDuelo/` | Escenario, clima, estandartes y efectos. |
| `src/components/ControlesDuelo/` | Botones de hechizos. |
| `src/components/ResultadoDuelo/` | Notificaciones y acciones al terminar. |
| `src/hooks/` | Lógica de combate y consulta del clima. |
| `src/services/clima.js` | Petición a Open-Meteo. |
| `src/data/` | Personajes y hechizos en JSON. |
| `public/images/` | Retratos, caras, emblemas e imágenes de hechizos. |

Cada página y componente mantiene su CSS propio. Los estilos globales se reservan para reglas generales del documento.

## Datos propios

`personajes.json` define `id`, `nombre`, `casa`, `imagen`, `imagenCara`, `emblemas`, `vidas`, `experiencia` y los identificadores de los hechizos asignados a cada tipo.

`hechizos.json` define `id`, `nombre`, `tipo`, `descripcion`, `imagen`, `color` y `danio`. Las referencias entre ambos archivos utilizan el `id` del hechizo. Mantener todos los daños en 1 permite equilibrar la versión inicial sin impedir cambios posteriores.

Los archivos de imagen deben coincidir exactamente con las rutas del JSON. Por ejemplo, `/images/personajes/harry-potter.png` corresponde a `public/images/personajes/harry-potter.png`. Cambiar una extensión requiere actualizar también las referencias.

## API del clima

Se utiliza [Open-Meteo](https://open-meteo.com/) con las coordenadas fijas de Bilbao, aproximadamente `43.26, -2.93`. No se solicita la ubicación del usuario.

```text
https://api.open-meteo.com/v1/forecast?latitude=43.26&longitude=-2.93&current=weather_code
```

El servicio obtiene `current.weather_code`. La agrupación visual empleada es intencionadamente sencilla: códigos 0 y 1 para despejado, códigos desde 51 para mal tiempo y el resto para nublado. No pretende representar todos los matices de la clasificación meteorológica.

Si la consulta falla, el duelo mantiene el ambiente nublado y muestra un aviso. El clima modifica la presentación del escenario y no afecta al daño ni al resultado del combate.

## Decisiones de desarrollo

La primera versión consultaba una API de personajes de Harry Potter. Se sustituyó por un catálogo propio para elegir duelistas adecuados y controlar sus imágenes y estadísticas. La API externa se conservó mediante el clima, con una función independiente del catálogo.

La idea inicial de guardar un historial dio paso a la experiencia acumulada. El combate evolucionó de un número de victorias necesario a vidas y daño definidos en los datos. Después, la lógica del duelo se separó en hooks y la interfaz en componentes.

El flujo de Git utiliza `main`, `dev` y ramas de trabajo por funcionalidad. Los cambios se integran mediante pull requests hacia `dev`.

## Estado y mejoras pendientes

La selección, las reglas de combate, la experiencia y la consulta del clima se han comprobado manualmente durante el desarrollo. Esta documentación no certifica una ejecución reciente de `build`, `lint` ni pruebas automatizadas sobre la versión final.

Antes de entregar, falta revisar las rutas e integración de todas las imágenes y ejecutar los comandos de comprobación disponibles. Los GIF al pasar el ratón, el desbloqueo mediante experiencia y el comportamiento especial de las maldiciones imperdonables son ampliaciones propuestas, no funciones confirmadas de esta versión.

## Créditos

Proyecto académico no oficial inspirado en Harry Potter. Los personajes y las imágenes procedentes de la saga pertenecen a sus titulares. Parte de las ilustraciones de hechizos y otros recursos se han preparado con asistencia de IA. La información de referencia se ha consultado en [Harry Potter Wiki](https://harrypotter.fandom.com/es/wiki/Portada).

El clima procede de Open-Meteo. Documentación técnica de referencia: [React](https://react.dev/), [Vite](https://vite.dev/) y [MDN](https://developer.mozilla.org/es/).
