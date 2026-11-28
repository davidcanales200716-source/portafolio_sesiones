interface PruebaSaludo {
    nombre: string;
    apellido?: string;
}

function generarSaludoEstudiante(nombreEstudiante: string, apellidoEstudiante?: string): string {
    const nombreLimpio: string = nombreEstudiante.trim();
    const apellidoLimpio: string | undefined = apellidoEstudiante?.trim();

    if (apellidoLimpio && apellidoLimpio.length > 0) {
        return `Bienvenido/a a la plataforma académica, ${nombreLimpio} ${apellidoLimpio}.`;
    }

    return `Bienvenido/a a la plataforma académica, ${nombreLimpio}.`;
}

const casosPrueba: PruebaSaludo[] = [
    { nombre: "María", apellido: "Portillo" },
    { nombre: "Kevin" }
];

for (const caso of casosPrueba) {
    const mensajeSaludo: string = generarSaludoEstudiante(caso.nombre, caso.apellido);
    console.log(mensajeSaludo);
}