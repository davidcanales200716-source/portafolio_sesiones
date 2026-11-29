const esNumeroPar = (numero: number): boolean => {
  return numero % 2 === 0;
};

const numeros: number[] = [4, 7, 12, 19];

for (const n of numeros) {
  if (esNumeroPar(n)) {
    console.log(`El número ${n} es par.`);
  } else {
    console.log(`El número ${n} es impar.`);
  }
}