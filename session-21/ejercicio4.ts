const departamentos: string[] = ["San Miguel", "La Unión", "Morazán"];

// Al consultar departamentos[3], en ejecución devuelve `undefined` porque el índice 3 no existe
// (en TypeScript, con noUncheckedIndexedAccess o revisando el rango, es un acceso fuera de límite).
console.log("Acceso fuera de rango (índice 3):", departamentos[3]);

// Corrección usando length para obtener el último elemento válido:
console.log("Último departamento:", departamentos[departamentos.length - 1]);

// Justificación:
// El arreglo contiene 3 elementos, por lo que sus índices válidos van de 0 a 2 (0, 1 y 2).