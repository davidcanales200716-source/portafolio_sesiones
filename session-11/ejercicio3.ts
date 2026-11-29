function registrarEstudiante(
  nombre: string,
  carrera: string = "Ingeniería en Desarrollo de Software"
): string {
  return `Estudiante registrado: ${nombre} | Carrera: ${carrera}`;
}

console.log(registrarEstudiante("Kevin Mejía"));
console.log(registrarEstudiante("Andrea Rivas", "Licenciatura en Administración de Empresas"));