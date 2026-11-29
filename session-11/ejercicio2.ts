function calcularConDescuento(precio: number, porcentajeDescuento: number = 10): number {
  const descuento: number = precio * (porcentajeDescuento / 100);
  return precio - descuento;
}

const compraNormal: number = calcularConDescuento(40);
const compraPromo: number = calcularConDescuento(40, 25);

console.log(`Precio con descuento normal (10%): $${compraNormal.toFixed(2)}`);
console.log(`Precio con promoción (25%): $${compraPromo.toFixed(2)}`);