const ventas: number[] = [2.5, 4.75, 1.5, 6.0, 3.25];
let totalVentas: number = 0;

for (const importe of ventas) {
  totalVentas += importe;
}

console.log(`Total recaudado en ventas: $${totalVentas.toFixed(2)}`);