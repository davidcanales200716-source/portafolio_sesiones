// 1. Mostrar el encabezado del sistema (sin retorno)
function mostrarEncabezadoSistema(): void {
    console.log("========================================");
    console.log("     SISTEMA DE REGISTRO DE VENTAS      ");
    console.log("========================================");
}

// 2. Validar o convertir el precio ingresado
function validarYConvertirPrecio(precioIngresado: string): number {
    const precioNumerico: number = parseFloat(precioIngresado);
    if (isNaN(precioNumerico) || precioNumerico <= 0) {
        return 0;
    }
    return precioNumerico;
}

// 3. Clasificar el tipo de cliente según su código o categoría
function clasificarTipoCliente(codigoCategoria: string): string {
    const codigoNormalizado: string = codigoCategoria.trim().toUpperCase();
    if (codigoNormalizado === "VIP") {
        return "Cliente Frecuente (15% de descuento)";
    } else if (codigoNormalizado === "EST") {
        return "Estudiante Universitario (10% de descuento)";
    }
    return "Cliente General (Sin descuento)";
}

// 4. Calcular el total de la venta aplicando el descuento correspondiente
function calcularTotalVenta(precioUnitario: number, cantidad: number, codigoCategoria: string): number {
    const subtotal: number = precioUnitario * cantidad;
    const codigoNormalizado: string = codigoCategoria.trim().toUpperCase();
    let porcentajeDescuento: number = 0;

    if (codigoNormalizado === "VIP") {
        porcentajeDescuento = 0.15;
    } else if (codigoNormalizado === "EST") {
        porcentajeDescuento = 0.10;
    }

    return subtotal - (subtotal * porcentajeDescuento);
}

// 5. Mostrar el resumen final (sin retorno)
function mostrarResumenVenta(
    nombreCliente: string,
    tipoCliente: string,
    cantidad: number,
    precioUnitario: number,
    totalPagar: number
): void {
    console.log("\n--- RESUMEN DE LA VENTA ---");
    console.log(`Cliente:         ${nombreCliente}`);
    console.log(`Clasificación:   ${tipoCliente}`);
    console.log(`Cantidad:        ${cantidad} unidad(es)`);
    console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
    console.log(`Total a pagar:   $${totalPagar.toFixed(2)}`);
    console.log("---------------------------");
}

// --- Ejecución principal del programa ---
mostrarEncabezadoSistema();

const clienteEntrada: string = "Valeria Castro";
const categoriaEntrada: string = "EST";
const precioEntrada: string = "25.50";
const cantidadEntrada: number = 3;

const precioValido: number = validarYConvertirPrecio(precioEntrada);

if (precioValido > 0 && cantidadEntrada > 0) {
    const tipoCliente: string = clasificarTipoCliente(categoriaEntrada);
    const totalFinal: number = calcularTotalVenta(precioValido, cantidadEntrada, categoriaEntrada);
    mostrarResumenVenta(clienteEntrada, tipoCliente, cantidadEntrada, precioValido, totalFinal);
} else {
    console.log("Error: El precio o la cantidad ingresada no son válidos.");
}