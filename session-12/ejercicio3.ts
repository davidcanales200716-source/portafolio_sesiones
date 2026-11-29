function registrarTelefonos(nombreEstudiante: string, ...telefonos: string[]): void {
  console.log(`Estudiante: ${nombreEstudiante}`);
  if (telefonos.length === 0) {
    console.log("  No se registraron números telefónicos.");
    return;
  }

  telefonos.forEach((telefono, indice) => {
    console.log(`  Teléfono ${indice + 1}: ${telefono}`);
  });
}

registrarTelefonos("Sofía Ramos", "7890-1234");
registrarTelefonos("Luis Mendoza", "7111-2222", "6333-4444");
registrarTelefonos("Elena Castro", "7555-6666", "6777-8888", "2660-9900");