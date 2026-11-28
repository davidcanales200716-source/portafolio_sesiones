// Funcion con parametro opcional: saludo para estudiantes
function saludarEstudiante(nombre: string, apellido?: string): string {
    if (apellido && apellido.trim() !== "") {
        return `Hola, ${nombre.trim()} ${apellido.trim()}. Bienvenido/a a la plataforma academica.`;
    }
    return `Hola, ${nombre.trim()}. Bienvenido/a a la plataforma academica.`;
}

// Pruebas: con apellido y solo con nombre
const saludoConApellido: string = saludarEstudiante("Carlos", "Mejia");
const saludoSoloNombre: string = saludarEstudiante("Valeria");

console.log(saludoConApellido);
console.log(saludoSoloNombre);