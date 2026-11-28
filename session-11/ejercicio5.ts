// ejercicio5.ts

const cursosDisponibles: string[] = [
    "Programacion Estructurada",
    "Programacion Orientada a Objetos",
    "Estructuras de Datos",
    "Bases de Datos",
    "Ingenieria de Software",
    "Desarrollo Web",
    "Sistemas Operativos",
    "Redes de Computadoras"
];

// Funcion con limite por defecto de 5 resultados
function buscarCursos(textoBusqueda: string, limiteResultados: number = 5): string[] {
    const limiteValido: number = limiteResultados > 0 ? Math.floor(limiteResultados) : 5;
    const termino: string = textoBusqueda.trim().toLowerCase();

    const coincidencias: string[] = [];
    for (let i: number = 0; i < cursosDisponibles.length && coincidencias.length < limiteValido; i++) {
        if (cursosDisponibles[i].toLowerCase().includes(termino)) {
            coincidencias.push(cursosDisponibles[i]);
        }
    }
    return coincidencias;
}

// Pruebas: limite por defecto (5) y limite personalizado (2)
const resultadosPorDefecto: string[] = buscarCursos("a");
const resultadosLimitados: string[] = buscarCursos("Programacion", 2);

console.log(`Resultados por defecto (max 5): ${resultadosPorDefecto.join(", ")}`);
console.log(`Resultados con limite 2: ${resultadosLimitados.join(", ")}`);