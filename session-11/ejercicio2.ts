// Funcion con valor por defecto: descuento del 10%
function calcularDescuento(precio: number, porcentajeDescuento: number = 10): number {
    if (precio <= 0 || Number.isNaN(precio)) {
        return 0;
    }
    const descuento: number = precio * (porcentajeDescuento / 100);
    return precio - descuento;
}

// Pruebas: descuento predeterminado (10%) y descuento personalizado (25%)
const totalPromocionNormal: number = calcularDescuento(40);
const totalPromocionEspecial: number = calcularDescuento(40, 25);

console.log(`Total con descuento del 10%: $${totalPromocionNormal.toFixed(2)}`);
console.log(`Total con descuento del 25%: $${totalPromocionEspecial.toFixed(2)}`);