// 1. Representación de las solicitudes
interface SolicitudPrestamo {
  id: number;
  estudiante: string;
  libro: string;
  categoria: string;
}

const solicitudes: SolicitudPrestamo[] = [
  {
    id: 101,
    estudiante: "Ana Martínez",
    libro: "Fundamentos de TypeScript",
    categoria: "Tecnología"
  },
  {
    id: 102,
    estudiante: "Carlos Hernández",
    libro: "Historia de El Salvador",
    categoria: "Historia"
  },
  {
    id: 103,
    estudiante: "Lucía Gómez",
    libro: "Redes de Computadoras",
    categoria: "Tecnología"
  }
];

console.log("=== 1. ARREGLO INICIAL ===");
console.log("Solicitudes iniciales:", solicitudes);

// 2. Registro y atención de solicitudes
// Agregar al final con push
solicitudes.push({
  id: 104,
  estudiante: "Mateo Rivera",
  libro: "Cálculo Integral",
  categoria: "Matemática"
});

// Incorporar al inicio con unshift
solicitudes.unshift({
  id: 105,
  estudiante: "Sofía Cruz",
  libro: "Arquitectura de Software",
  categoria: "Tecnología"
});

console.log("\n=== 2. LISTA ANTES DE ATENDER ===");
console.log("Orden actual:", solicitudes);

// Retirar la primera solicitud con shift
const solicitudAtendida: SolicitudPrestamo | undefined = solicitudes.shift();

console.log("\n=== ATENCIÓN CON SHIFT ===");
if (solicitudAtendida) {
  console.log(
    `Atendida solicitud #${solicitudAtendida.id} - Estudiante: ${solicitudAtendida.estudiante} | Libro: "${solicitudAtendida.libro}"`
  );
} else {
  console.log("No hay solicitudes pendientes para atender.");
}

// 3. Consulta de solicitudes pendientes con find y filter
console.log("\n=== 3. CONSULTAS CON FIND Y FILTER ===");

// Búsqueda con find (caso encontrado)
const idExistente = 103;
const encontrada: SolicitudPrestamo | undefined = solicitudes.find((s) => s.id === idExistente);
if (encontrada) {
  console.log(`Solicitud encontrada (ID ${idExistente}):`, encontrada);
} else {
  console.log(`No se encontró ninguna solicitud pendiente con ID ${idExistente}.`);
}

// Búsqueda con find (caso sin coincidencia)
const idInexistente = 999;
const noEncontrada: SolicitudPrestamo | undefined = solicitudes.find((s) => s.id === idInexistente);
if (noEncontrada) {
  console.log(`Solicitud encontrada (ID ${idInexistente}):`, noEncontrada);
} else {
  console.log(`No se encontró ninguna solicitud pendiente con ID ${idInexistente}.`);
}

// Consulta con filter para categoría "Tecnología"
const pendientesTecnologia: SolicitudPrestamo[] = solicitudes.filter(
  (s) => s.categoria === "Tecnología"
);
console.log('Solicitudes pendientes de "Tecnología":', pendientesTecnologia);

// 4. Comprobación de resultados
console.log("\n=== 4. RESULTADOS FINALES ===");
console.log("Arreglo final de solicitudes pendientes:", solicitudes);
console.log("Cantidad final de solicitudes pendientes (.length):", solicitudes.length);
console.log("Cantidad de solicitudes filtradas en Tecnología (.length):", pendientesTecnologia.length);

// Explicación:
// - push, unshift y shift SÍ modifican el arreglo original (`solicitudes`).
// - find y filter NO modifican el arreglo original: `find` devuelve solo el primer elemento que cumple
//   (o undefined si no hay coincidencia), y `filter` crea un arreglo nuevo con las coincidencias.
// - Por eso `filter` NO retiró ninguna solicitud del arreglo original; la cantidad en `solicitudes`
//   permanece igual antes y después de llamar a `filter`.