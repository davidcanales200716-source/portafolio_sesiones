function calcularAhorroAcumulado(dias: number): number {
  if (dias < 0 || !Number.isInteger(dias)) {
    console.log("Error: la cantidad de días no puede ser negativa.");
    return 0;
  }

  if (dias === 0) {
    return 0;
  }

  return dias + calcularAhorroAcumulado(dias - 1);
}

console.log("Ahorro en 5 días:", calcularAhorroAcumulado(5));
console.log("Ahorro en 0 días:", calcularAhorroAcumulado(0));
console.log("Ahorro en -3 días:", calcularAhorroAcumulado(-3));