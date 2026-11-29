interface Paciente {
  identificador: number;
  nombre: string;
  motivoConsulta: string;
}

// 4 pacientes iniciales
const colaPacientes: Paciente[] = [
  { identificador: 1, nombre: "Ana Rivas", motivoConsulta: "Chequeo general" },
  { identificador: 2, nombre: "Carlos Mejía", motivoConsulta: "Dolor de cabeza" },
  { identificador: 3, nombre: "Sofía Flores", motivoConsulta: "Gripe" },
  { identificador: 4, nombre: "Mateo Cruz", motivoConsulta: "Control de presión" }
];
console.log("Cola inicial:", colaPacientes);

// .push() agrega al final
colaPacientes.push({ identificador: 5, nombre: "Elena Castro", motivoConsulta: "Alergia" });
console.log("Tras .push() al final:", colaPacientes);

// .unshift() agrega al inicio
colaPacientes.unshift({ identificador: 6, nombre: "Luis Gómez", motivoConsulta: "Fiebre alta" });
console.log("Tras .unshift() de emergencia al inicio:", colaPacientes);

// .shift() retira al primero
const atendido: Paciente | undefined = colaPacientes.shift();
if (atendido) {
  console.log("Paciente llamado a consultorio (.shift()):", atendido.nombre);
}
console.log("Cola tras .shift():", colaPacientes);

// .pop() retira al último
const cancelado: Paciente | undefined = colaPacientes.pop();
if (cancelado) {
  console.log("Paciente que canceló turno (.pop()):", cancelado.nombre);
}
console.log("Cola tras .pop():", colaPacientes);

// .splice() para insertar en índice 1 sin eliminar (deleteCount = 0)
colaPacientes.splice(1, 0, {
  identificador: 7,
  nombre: "Doña Marta",
  motivoConsulta: "Atención preferencial"
});
console.log("Tras insertar en índice 1 con .splice():", colaPacientes);

// .splice() para retirar al paciente del índice 2 (deleteCount = 1)
const derivados: Paciente[] = colaPacientes.splice(2, 1);
console.log("Paciente derivado (índice 2):", derivados);
console.log("Cola tras retirar índice 2:", colaPacientes);

// .slice() para obtener los próximos 2 pacientes sin modificar el original
const proximosDos: Paciente[] = colaPacientes.slice(0, 2);
console.log("Próximos dos pacientes (.slice()):", proximosDos);
console.log("Cola completa original (no se modifica con .slice()):", colaPacientes);