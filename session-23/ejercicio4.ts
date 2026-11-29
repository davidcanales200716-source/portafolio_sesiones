interface Solicitud {
  id: number;
  nombreEstudiante: string;
  problemaReportado: string;
}

// 4 solicitudes iniciales
const solicitudes: Solicitud[] = [
  { id: 1, nombreEstudiante: "Kevin López", problemaReportado: "No abre Visual Studio Code" },
  { id: 2, nombreEstudiante: "Valeria Díaz", problemaReportado: "Sin acceso a internet" },
  { id: 3, nombreEstudiante: "José Hernández", problemaReportado: "Error al compilar TypeScript" },
  { id: 4, nombreEstudiante: "Camila Ortiz", problemaReportado: "Teclado no responde" }
];
console.log("Solicitudes iniciales:", solicitudes);

// .push() al final
solicitudes.push({
  id: 5,
  nombreEstudiante: "Diego Ramos",
  problemaReportado: "Falta de licencia de software"
});
console.log("Después de .push():", solicitudes);

// .unshift() urgente al inicio
solicitudes.unshift({
  id: 6,
  nombreEstudiante: "Andrea Torres",
  problemaReportado: "Equipo apagado en examen"
});
console.log("Después de .unshift():", solicitudes);

// .shift() atiende la primera
const primeraAtendida: Solicitud | undefined = solicitudes.shift();
if (primeraAtendida) {
  console.log("Atendiendo primera solicitud (.shift()):", primeraAtendida.nombreEstudiante);
}
console.log("Después de .shift():", solicitudes);

// .pop() retira la última porque resolvió su problema
const ultimaResuelta: Solicitud | undefined = solicitudes.pop();
if (ultimaResuelta) {
  console.log("Retirada última solicitud resuelta (.pop()):", ultimaResuelta.nombreEstudiante);
}
console.log("Después de .pop():", solicitudes);

// .splice() para insertar prioritaria en índice 1 sin eliminar
solicitudes.splice(1, 0, {
  id: 7,
  nombreEstudiante: "Marcos Reyes",
  problemaReportado: "Proyector desconectado"
});
console.log("Después de insertar en índice 1 con .splice():", solicitudes);

// .splice() para retirar la solicitud del índice 3
const otroTecnico: Solicitud[] = solicitudes.splice(3, 1);
console.log("Solicitud asignada a otro técnico (índice 3):", otroTecnico);
console.log("Después de retirar índice 3 con .splice():", solicitudes);

// .slice() para obtener las próximas 2 solicitudes
const proximasDosSolicitudes: Solicitud[] = solicitudes.slice(0, 2);
console.log("Próximas dos solicitudes (.slice()):", proximasDosSolicitudes);
console.log("Fila completa actual:", solicitudes);

// Explicación:
// - push, pop, shift, unshift y splice modifican directamente el arreglo original (`solicitudes`).
// - `slice(0, 2)` devuelve un nuevo arreglo con los dos primeros elementos y no altera `solicitudes`,
//   lo cual se comprueba al imprimir `solicitudes` después de llamar a `.slice()` y ver que mantiene todos sus elementos.