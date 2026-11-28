// 1. Mostrar el encabezado del sistema
function mostrarEncabezado(): void {
    console.log("========================================");
    console.log("     SISTEMA DE REGISTRO DE VENTAS      ");
    console.log("========================================");
}

// 2. Convertir y validar el precio ingresado
function convertirPrecio(precioTexto: string): number {
    const precio: number = Number(precioTexto);
    if (isNaN(precio) || precio <= 0) {
        return 0;
    }
    return precio;
}

// 3. Clasificar el tipo de cliente
function clasificarCliente(categoria: string): string {
    if (categoria === "VIP") {
        return "Cliente VIP (15% desc.)";
    }
    if (categoria === "EST") {
        return "Estudiante (10% desc.)";
    }
    return "Cliente General (0% desc.)";
}

// 4. Calcular el total de la venta
function calcularTotal(precio: number, cantidad: number, categoria: string): number {
    const subtotal: number = precio * cantidad;

    if (categoria === "VIP") {
        return subtotal * 0.85;
    }
    if (categoria === "EST") {
        return subtotal * 0.90;
    }
    return subtotal;
}

// 5. Mostrar el resumen final
function mostrarResumen(cliente: string, tipoCliente: string, cantidad: number, precio: number, total: number): void {
    console.log("\n--- RESUMEN DE LA VENTA ---");
    console.log(`Cliente: ${cliente}`);
    console.log(`Tipo: ${tipoCliente}`);
    console.log(`Cantidad: ${cantidad}`);
    console.log(`Precio unitario: $${precio.toFixed(2)}`);
    console.log(`Total a pagar: $${total.toFixed(2)}`);
}

// Ejecución del programa
mostrarEncabezado();

const cliente: string = "Valeria Castro";
const categoria: string = "EST";
const precioIngresado: string = "25.50";
const cantidad: number = 3;

const precioValido: number = convertirPrecio(precioIngresado);

if (precioValido > 0 && cantidad > 0) {
    const tipoCliente: string = clasificarCliente(categoria);
    const totalPagar: number = calcularTotal(precioValido, cantidad, categoria);
    mostrarResumen(cliente, tipoCliente, cantidad, precioValido, totalPagar);
} else {
    console.log("Error: precio o cantidad no válidos.");
}