function duplicarPrecio(precio: number): number {
  precio = precio * 2;
  return precio;
}

const precioOriginal: number = 12.5;
console.log("Precio antes de llamar a la función:", precioOriginal);

const precioDuplicado: number = duplicarPrecio(precioOriginal);
console.log("Valor retornado por la función:", precioDuplicado);
console.log("Precio después de llamar a la función:", precioOriginal);