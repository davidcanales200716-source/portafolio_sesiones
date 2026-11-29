interface ReporteLote {
  totalElementos: number;
  mensaje: string;
}

function reportarConteoLote<T>(lote: T[]): ReporteLote {
  return {
    totalElementos: lote.length,
    mensaje: `Operación confirmada: se procesaron ${lote.length} elementos.`
  };
}

const codigosBarras: string[] = ["7410001", "7410002", "7410003", "7410004"];
const descripciones: string[] = ["Agua embotellada", "Galletas saladas"];
const existencias: boolean[] = [true, true, false];

console.log(reportarConteoLote(codigosBarras));
console.log(reportarConteoLote(descripciones));
console.log(reportarConteoLote(existencias));