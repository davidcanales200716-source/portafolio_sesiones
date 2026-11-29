function obtenerPrimerElemento<T>(elementos: T[]): T | undefined {
  return elementos[0];
}

const usuariosEnEspera: string[] = ["Carlos", "María", "José"];
const ticketsAsignados: number[] = [101, 102, 103];

// TypeScript infiere string | undefined y number | undefined sin usar any ni conversiones forzadas.
const primerUsuario = obtenerPrimerElemento(usuariosEnEspera);
const primerTicket = obtenerPrimerElemento(ticketsAsignados);

console.log("Primer usuario en espera:", primerUsuario);
console.log("Primer ticket asignado:", primerTicket);