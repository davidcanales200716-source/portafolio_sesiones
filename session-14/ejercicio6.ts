const cursos: string[] = [
    "Programacion Estructurada",
    "Bases de Datos",
    "Redes",
    "Sistemas Operativos",
    "Estadistica",
    "Ingles Tecnico",
    "Ingenieria de Software"
];

// Valor por defecto: maxResultados = 5
function buscarCursos(texto: string, maxResultados: number = 5): string[] {
    const encontrados: string[] = cursos.filter((curso) =>
        curso.toLowerCase().includes(texto.toLowerCase())
    );
    return encontrados.slice(0, maxResultados);
}

// Pruebas: limite por defecto (5) y limite personalizado (2)
const busquedaPorDefecto: string[] = buscarCursos("a");
const busquedaPersonalizada: string[] = buscarCursos("a", 2);

console.log(`Resultados por defecto (max 5): ${busquedaPorDefecto.join(", ")}`);
console.log(`Resultados con limite 2: ${busquedaPersonalizada.join(", ")}`);