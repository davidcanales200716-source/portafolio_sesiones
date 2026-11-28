function mostrarBienvenidaParticipante(nombreParticipante: string): void {
    console.log("==========================================");
    console.log("   BIENVENIDO AL EVENTO UNIVERSITARIO     ");
    console.log("==========================================");
    console.log(`Participante: ${nombreParticipante}`);
    console.log("Muchas gracias por asistir y ser parte de esta jornada académica.\n");
}

// Llamadas a la función con tres nombres diferentes
mostrarBienvenidaParticipante("Carlos Martínez");
mostrarBienvenidaParticipante("Sofía Hernández");
mostrarBienvenidaParticipante("Diego Ramírez");