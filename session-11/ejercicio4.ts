// Funcion con impuesto opcional
function calcularPrecioFinal(precioBase: number, porcentajeImpuesto?: number): number {
    if (precioBase <= 0 || Number.isNaN(precioBase)) {
        return 0;
    }
    if (porcentajeImpuesto !== undefined && !Number.isNaN(porcentajeImpuesto) && porcentajeImpuesto >= 0) {
        return precioBase + precioBase * (porcentajeImpuesto / 100);
    }
    return precioBase;
}

// Pruebas: sin impuesto y con impuesto del 13%
const precioSinImpuesto: number = calcularPrecioFinal(25.5);
const precioConImpuesto: number = calcularPrecioFinal(25.5, 13);

console.log(`Precio final sin impuesto: $${precioSinImpuesto.toFixed(2)}`);
console.log(`Precio final con impuesto del 13%: $${precioConImpuesto.toFixed(2)}`);