// Funcion con impuesto opcional
function calcularPrecioFinal(precioBase: number, porcentajeImpuesto?: number): number {
  if (porcentajeImpuesto !== undefined) {
    return precioBase + precioBase * (porcentajeImpuesto / 100);
  }
  return precioBase;
}

const sinImpuesto: number = calcularPrecioFinal(15.5);
const conImpuesto: number = calcularPrecioFinal(15.5, 13);

console.log(`Precio final sin impuesto: $${sinImpuesto.toFixed(2)}`);
console.log(`Precio final con 13% de impuesto: $${conImpuesto.toFixed(2)}`);