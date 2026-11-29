function fibonacci(posicion: number): number {
  if (posicion < 0 || !Number.isInteger(posicion)) {
    console.log("Error: la posición debe ser un entero mayor o igual a 0.");
    return 0;
  }

  if (posicion === 0) {
    return 0;
  }

  if (posicion === 1) {
    return 1;
  }

  return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}

function mostrarPrimerosTerminos(cantidad: number): void {
  if (cantidad <= 0 || !Number.isInteger(cantidad)) {
    console.log("Error: ingrese una cantidad positiva de términos.");
    return;
  }

  const serie: number[] = [];
  for (let i = 0; i < cantidad; i++) {
    serie.push(fibonacci(i));
  }

  console.log(`Primeros ${cantidad} términos de Fibonacci:`, serie.join(", "));
}

console.log("Término en posición 4:", fibonacci(4));
mostrarPrimerosTerminos(7);