const calificaciones: number[] = [8.5, 6.0, 9.2, 7.8, 5.5];

calificaciones.forEach((nota: number, indice: number) => {
  console.log(`Evaluación #${indice + 1}: ${nota.toFixed(1)}`);
});