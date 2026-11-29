// Valor por defecto: porcentaje = 10
function calcularDescuento(precio: number, porcentaje: number = 10): number {
    const descuento: number = precio * (porcentaje / 100);
    return precio - descuento;
}

// Pruebas: descuento por defecto (10%) y descuento distinto (20%)
const compraNormal: number = calcularDescuento(50);
const compraPromocion: number = calcularDescuento(50, 20);

console.log(`Total con descuento del 10%: $${compraNormal.toFixed(2)}`);
console.log(`Total con descuento del 20%: $${compraPromocion.toFixed(2)}`);