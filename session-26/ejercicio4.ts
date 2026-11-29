const notas: number[] = [5.5, 7.0, 8.2, 4.8, 6.0, 9.0];
const notaMinima: number = 6.0;
let aprobados: number = 0;

for (const nota of notas) {
  if (nota >= notaMinima) {
    aprobados++;
  }
}

console.log(`Estudiantes aprobados (nota >= ${notaMinima.toFixed(1)}): ${aprobados}`);