// Alternativa A: modifica directamente el arreglo original (efecto secundario).
function aumentarPreciosDirecto(precios: number[], aumento: number = 0.25): void {
  for (let i = 0; i < precios.length; i++) {
    precios[i] = precios[i] + aumento;
  }
}

// Alternativa B: crea y retorna un nuevo arreglo sin modificar el original.
// Usamos .map() porque recorre cada elemento y devuelve un arreglo nuevo en TypeScript sin mutar el origen.
function aumentarPreciosSeguro(precios: readonly number[], aumento: number = 0.25): number[] {
  return precios.map((precio: number): number => precio + aumento);
}

const preciosBaseA: number[] = [1.0, 2.5, 4.0];
aumentarPreciosDirecto(preciosBaseA, 0.25);
console.log("Alternativa A (original alterado):", preciosBaseA);

const preciosBaseB: number[] = [1.0, 2.5, 4.0];
const preciosAjustadosB: number[] = aumentarPreciosSeguro(preciosBaseB, 0.25);
console.log("Alternativa B (original intacto):", preciosBaseB);
console.log("Alternativa B (nuevo arreglo):", preciosAjustadosB);