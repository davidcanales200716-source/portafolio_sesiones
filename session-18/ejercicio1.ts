function calcularFactorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    console.log("Error: ingrese un número entero no negativo.");
    return 0;
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  return n * calcularFactorial(n - 1);
}

console.log("Factorial de 4:", calcularFactorial(4));
console.log("Factorial de 0:", calcularFactorial(0));
console.log("Factorial de -2:", calcularFactorial(-2));