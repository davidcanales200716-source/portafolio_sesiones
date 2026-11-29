const libros: string[] = [
  "Introducción a los Algoritmos",
  "TypeScript Práctico",
  "Estructuras de Datos"
];

// 1) for tradicional
console.log("--- Con for tradicional ---");
for (let i: number = 0; i < libros.length; i++) {
  console.log(`Libro ${i + 1}: ${libros[i]}`);
}

// 2) for...of
console.log("--- Con for...of ---");
for (const titulo of libros) {
  console.log(`Libro: ${titulo}`);
}

// 3) forEach()
console.log("--- Con forEach() ---");
libros.forEach((titulo: string) => {
  console.log(`Libro: ${titulo}`);
});

// Comparación y elección:
// - `for...of` suele ser el más legible y claro para leer cada elemento directamente.
// - Elegiría `for` tradicional cuando necesite el índice, recorrer en orden inverso o saltar posiciones.
// - Elegiría `forEach()` cuando ya esté trabajando con un callback sencillo sobre todo el arreglo sin usar `break` ni `return` anticipado del ciclo.