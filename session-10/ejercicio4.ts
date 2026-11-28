function generarSaludoPersonalizado(nombrePersona: string): string {
    return `¡Hola, ${nombrePersona}! Te damos una cordial bienvenida a la Universidad de Oriente (UNIVO).`;
}

// Guardar el valor retornado en variables y mostrarlo en consola
const saludoEstudiante1: string = generarSaludoPersonalizado("Andrea Gómez");
const saludoEstudiante2: string = generarSaludoPersonalizado("Luis Morales");

console.log(saludoEstudiante1);
console.log(saludoEstudiante2);