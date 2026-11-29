// Si no se recibe ninguna nota, retorna 0 para evitar dividir entre 0.
function calcularPromedio(...notas: number[]): number {
  if (notas.length === 0) {
    return 0;
  }

  let suma: number = 0;
  for (const nota of notas) {
    suma += nota;
  }
  return suma / notas.length;
}

console.log("Promedio de una nota:", calcularPromedio(9.0));
console.log("Promedio de varias notas:", calcularPromedio(8.0, 7.5, 9.5, 8.5));
console.log("Promedio sin notas:", calcularPromedio());