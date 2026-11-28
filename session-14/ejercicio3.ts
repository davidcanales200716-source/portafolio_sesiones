// ejercicio3.ts

// Valor por defecto: Ingenieria en Desarrollo de Software
function registrarEstudiante(
    nombre: string,
    carrera: string = "Ingenieria en Desarrollo de Software"
): string {
    return `Estudiante: ${nombre} | Carrera: ${carrera}`;
}

// Pruebas: carrera por defecto y otra carrera
const registro1: string = registrarEstudiante("Andrea Lopez");
const registro2: string = registrarEstudiante("Mateo Rivas", "Ingenieria Industrial");

console.log(registro1);
console.log(registro2);