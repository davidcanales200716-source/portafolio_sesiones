function agregarEstudiante(lista: string[], nuevoEstudiante: string): void {
  lista.push(nuevoEstudiante);
}

const presentes: string[] = ["Ana", "Carlos", "Mario"];
console.log("Antes de llamar a la función:", presentes, "| Cantidad:", presentes.length);

agregarEstudiante(presentes, "Lucía");
console.log("Después de llamar a la función:", presentes, "| Cantidad:", presentes.length);