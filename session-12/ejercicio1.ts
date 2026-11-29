function sumarCalificaciones(...calificaciones: number[]): number {
  let total: number = 0;
  for (const nota of calificaciones) {
    total += nota;
  }
  return total;
}

console.log("Una nota (8.5):", sumarCalificaciones(8.5));
console.log("Tres notas (7.0, 8.0, 9.0):", sumarCalificaciones(7.0, 8.0, 9.0));
console.log("Sin notas:", sumarCalificaciones());