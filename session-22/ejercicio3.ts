type LineaCompra = [string, number, number];

function calcularCobroPupusa(orden: LineaCompra): number {
  const [producto, precioUnitario, cantidad] = orden;
  const total: number = precioUnitario * cantidad;

  console.log(`Producto: ${producto}`);
  console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
  console.log(`Cantidad: ${cantidad}`);
  console.log(`Total a pagar: $${total.toFixed(2)}`);

  return total;
}

const ordenPupusas: LineaCompra = ["Pupusas revueltas", 0.75, 6];
calcularCobroPupusa(ordenPupusas);