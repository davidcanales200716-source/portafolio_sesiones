type ItemFerreteria = [string, string, number, number];

const inventarioMostrador: ItemFerreteria[] = [
  ["FER-001", "Martillo de uña", 8.5, 12],
  ["FER-002", "Destornillador plano", 3.25, 25],
  ["FER-003", "Cinta métrica 5m", 6.0, 10],
  ["FER-004", "Alicate universal", 7.75, 8]
];

let valorTotalRetenido: number = 0;

console.log("=== REPORTE DE INVENTARIO DE MOSTRADOR ===");
for (const [sku, herramienta, precio, stock] of inventarioMostrador) {
  const subtotalItem: number = precio * stock;
  valorTotalRetenido += subtotalItem;
  console.log(
    `[${sku}] ${herramienta} | Precio: $${precio.toFixed(2)} | Stock: ${stock} | Subtotal: $${subtotalItem.toFixed(2)}`
  );
}

console.log(`Valor monetario total retenido en stock: $${valorTotalRetenido.toFixed(2)}`);