function calcularAreaRectangulo(largo: number, ancho: number): number {
  return largo * ancho;
}

const areaSala: number = calcularAreaRectangulo(5, 4);
const areaPatio: number = calcularAreaRectangulo(8.5, 3);

console.log(`El área de la sala es ${areaSala} m².`);
console.log(`El área del patio es ${areaPatio} m².`);