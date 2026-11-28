function calcularAreaRectangulo(largo: number, ancho: number): number {
    return largo * ancho;
}

// Pruebas con dos espacios de dimensiones diferentes
const largoSala: number = 6.5;
const anchoSala: number = 4.2;
const areaSala: number = calcularAreaRectangulo(largoSala, anchoSala);

const largoOficina: number = 4.0;
const anchoOficina: number = 3.5;
const areaOficina: number = calcularAreaRectangulo(largoOficina, anchoOficina);

console.log(`El área de la sala (${largoSala}m x ${anchoSala}m) es de ${areaSala} m².`);
console.log(`El área de la oficina (${largoOficina}m x ${anchoOficina}m) es de ${areaOficina} m².`);