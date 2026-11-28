// Funcion con valor por defecto: Ingenieria en Desarrollo de Software
function registrarEstudiante(
    nombre: string,
    carrera: string = "Ingenieria en Desarrollo de Software"
): string {
    const carreraAsignada: string = carrera.trim() !== "" ? carrera.trim() : "Ingenieria en Desarrollo de Software";
    return `Estudiante registrado: ${nombre.trim()} - Carrera: ${carreraAsignada}.`;
}

// Pruebas: carrera por defecto y otra carrera
const registroSoftware: string = registrarEstudiante("Andrea Lopez");
const registroOtraCarrera: string = registrarEstudiante("Mateo Rivas", "Licenciatura en Administracion de Empresas");

console.log(registroSoftware);
console.log(registroOtraCarrera);