interface Taller {
  id: number;
  nombre: string;
  costo: number;
  cuposDisponibles: number;
}

interface Inscripcion {
  tallerId: number;
  cantidadParticipantes: number;
}

// Catálogo inicial con 4 talleres (uno sin cupos / tazas disponibles)
const talleres: Taller[] = [
  { id: 1, nombre: "Introducción a TypeScript", costo: 15.0, cuposDisponibles: 12 },
  { id: 2, nombre: "Git y GitHub básico", costo: 10.0, cuposDisponibles: 0 },
  { id: 3, nombre: "Diseño web con CSS", costo: 12.0, cuposDisponibles: 8 },
  { id: 4, nombre: "Bases de datos SQL", costo: 18.0, cuposDisponibles: 6 }
];
console.log("Talleres iniciales:", talleres);

// Agregar un nuevo taller con .push()
talleres.push({
  id: 5,
  nombre: "Lógica de programación",
  costo: 8.0,
  cuposDisponibles: 15
});
console.log("Talleres tras .push():", talleres);

// Filtrar talleres con cupos disponibles usando .filter()
const talleresConCupo: Taller[] = talleres.filter((t: Taller) => t.cuposDisponibles > 0);
console.log("Talleres con cupos disponibles:", talleresConCupo);

// Buscar taller por id con .find()
function buscarTaller(lista: Taller[], id: number): Taller | undefined {
  const taller = lista.find((item: Taller) => item.id === id);
  if (!taller) {
    console.log(`No existe el taller con ID ${id}.`);
    return undefined;
  }
  return taller;
}

// Inscripción a dos talleres
const inscripciones: Inscripcion[] = [
  { tallerId: 1, cantidadParticipantes: 3 },
  { tallerId: 3, cantidadParticipantes: 2 }
];

interface ResumenInscripcion {
  taller: string;
  participantes: number;
  subtotal: number;
}

const resumenLista: ResumenInscripcion[] = [];
for (const insc of inscripciones) {
  const t = buscarTaller(talleres, insc.tallerId);
  if (t) {
    resumenLista.push({
      taller: t.nombre,
      participantes: insc.cantidadParticipantes,
      subtotal: t.costo * insc.cantidadParticipantes
    });
  }
}

const resumenTexto: string[] = resumenLista.map(
  (r: ResumenInscripcion) => `${r.taller} (${r.participantes} pers.) -> $${r.subtotal.toFixed(2)}`
);

const totalInscripciones: number = resumenLista.reduce(
  (acc: number, item: ResumenInscripcion) => acc + item.subtotal,
  0
);

// Actualizar cupos con .forEach()
inscripciones.forEach((insc: Inscripcion) => {
  const t = buscarTaller(talleres, insc.tallerId);
  if (t && t.cuposDisponibles >= insc.cantidadParticipantes) {
    t.cuposDisponibles -= insc.cantidadParticipantes;
  }
});

console.log("Resumen de inscripción:", resumenTexto);
console.log(`Total recaudado: $${totalInscripciones.toFixed(2)}`);
console.log("Cupos restantes por taller:", talleres);