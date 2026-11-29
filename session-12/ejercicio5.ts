// Se usa un espacio (" ") como separador para que las palabras no queden pegadas.
function construirMensaje(...fragmentos: string[]): string {
  return fragmentos.join(" ");
}

const mensajeTramite = construirMensaje(
  "Su",
  "solicitud",
  "de",
  "constancia",
  "está",
  "en",
  "proceso."
);

console.log(mensajeTramite);
console.log("Sin fragmentos:", construirMensaje());