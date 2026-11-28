// ejercicio1.ts

// Parametro opcional: apellido?
function saludarEstudiante(nombre: string, apellido?: string): string {
    if (apellido) {
        return `Hola, ${nombre} ${apellido}. Bienvenido/a a la plataforma.`;
    }
    return `Hola, ${nombre}. Bienvenido/a a la plataforma.`;
}

// Pruebas: con apellido y solo con nombre
const saludo1: string = saludarEstudiante("Carlos", "Mejia");
const saludo2: string = saludarEstudiante("Valeria");

console.log(saludo1);
console.log(saludo2);