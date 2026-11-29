function buscarCursos(textoBusqueda: string, limiteResultados: number = 5): void {
  console.log(`Buscando cursos de "${textoBusqueda}" (máximo ${limiteResultados} resultados).`);
}

buscarCursos("TypeScript");
buscarCursos("Bases de Datos", 10);