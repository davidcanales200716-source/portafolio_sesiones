function saludarEstudiante(nombre: string, apellido?: string): string {
  if (apellido) {
    return `Hola, ${nombre} ${apellido}. Bienvenido/a a la plataforma académica.`;
  }
  return `Hola, ${nombre}. Bienvenido/a a la plataforma académica.`;
}

console.log(saludarEstudiante("Valeria", "López"));
console.log(saludarEstudiante("Diego"));