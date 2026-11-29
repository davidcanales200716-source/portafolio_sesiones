function contarCaracteres(texto: string): number {
  if (texto === "") {
    return 0;
  }

  return 1 + contarCaracteres(texto.slice(1));
}

const codigoBiblioteca: string = "UNIVO2026";
console.log(`Código "${codigoBiblioteca}" tiene ${contarCaracteres(codigoBiblioteca)} caracteres.`);
console.log(`Cadena vacía tiene ${contarCaracteres("")} caracteres.`);