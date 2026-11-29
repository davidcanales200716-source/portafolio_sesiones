function crearSaludoUNIVO(nombre: string): string {
  return `Hola, ${nombre}. ¡Bienvenido/a a la Universidad de Oriente!`;
}

const saludoUno: string = crearSaludoUNIVO("Mateo");
const saludoDos: string = crearSaludoUNIVO("Sofía");

console.log(saludoUno);
console.log(saludoDos);