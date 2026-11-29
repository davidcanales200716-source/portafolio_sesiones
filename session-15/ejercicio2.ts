function invertirArreglo<T>(elementos: readonly T[]): T[] {
  const invertido: T[] = [];
  for (let i = elementos.length - 1; i >= 0; i--) {
    invertido.push(elementos[i]);
  }
  return invertido;
}

const codigosDespacho: string[] = ["DSP-01", "DSP-02", "DSP-03"];
const montosFactura: number[] = [25.5, 40.0, 18.75];

const codigosInvertidos = invertirArreglo(codigosDespacho);
const montosInvertidos = invertirArreglo(montosFactura);

console.log("Códigos originales:", codigosDespacho);
console.log("Códigos invertidos:", codigosInvertidos);

console.log("Montos originales:", montosFactura);
console.log("Montos invertidos:", montosInvertidos);