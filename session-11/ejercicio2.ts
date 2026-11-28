interface CompraLibreria {
    precioEntrada: string | number;
    porcentajeEntrada?: string | number;
}

function calcularPrecioConDescuento(
    precioEntrada: string | number,
    porcentajeEntrada: string | number = 10
): number | null {
    const precioCompra: number = Number(precioEntrada);
    const porcentajeDescuento: number = Number(porcentajeEntrada);

    if (Number.isNaN(precioCompra) || precioCompra < 0) {
        console.log(`Error: el precio "${precioEntrada}" no es un número válido.`);
        return null;
    }

    if (Number.isNaN(porcentajeDescuento) || porcentajeDescuento < 0 || porcentajeDescuento > 100) {
        console.log(`Error: el porcentaje de descuento "${porcentajeEntrada}" no es válido.`);
        return null;
    }

    const montoDescuento: number = precioCompra * (porcentajeDescuento / 100);
    return precioCompra - montoDescuento;
}

const comprasPrueba: CompraLibreria[] = [
    { precioEntrada: "45.00" },
    { precioEntrada: 80, porcentajeEntrada: "25" },
    { precioEntrada: "invalid", porcentajeEntrada: 15 }
];

for (const compra of comprasPrueba) {
    const precioFinal: number | null = calcularPrecioConDescuento(compra.precioEntrada, compra.porcentajeEntrada);
    if (precioFinal !== null) {
        const porcentajeAplicado: number = Number(compra.porcentajeEntrada ?? 10);
        console.log(
            `Compra original: $${Number(compra.precioEntrada).toFixed(2)} | Descuento: ${porcentajeAplicado}% | Total a pagar: $${precioFinal.toFixed(2)}`
        );
    }
}