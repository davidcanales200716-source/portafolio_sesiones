interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface ItemCarrito {
  productoId: number;
  cantidad: number;
}

// 1. Catálogo inicial tipado
const catalogo: Producto[] = [
  { id: 1, nombre: "Teclado mecánico", precio: 45.0, stock: 10, categoria: "Periféricos" },
  { id: 2, nombre: "Mouse inalámbrico", precio: 20.0, stock: 0, categoria: "Periféricos" },
  { id: 3, nombre: "USB 64GB", precio: 12.5, stock: 15, categoria: "Almacenamiento" }
];
console.log("Catálogo inicial:", catalogo);

// 2. Agregar un producto con .push()
catalogo.push({
  id: 4,
  nombre: "Base para laptop",
  precio: 25.0,
  stock: 8,
  categoria: "Accesorios"
});
console.log("Catálogo tras .push():", catalogo);

// 3. Obtener productos con existencias usando .filter()
const disponibles: Producto[] = catalogo.filter((p: Producto) => p.stock > 0);
console.log("Productos con stock:", disponibles);

// 4. Buscar por id con .find() verificando existencia
function buscarProductoPorId(lista: Producto[], idBuscado: number): Producto | undefined {
  const encontrado = lista.find((item: Producto) => item.id === idBuscado);
  if (!encontrado) {
    console.log(`Producto con ID ${idBuscado} no encontrado.`);
    return undefined;
  }
  return encontrado;
}

// 5. Simular carrito de compras
const carrito: ItemCarrito[] = [
  { productoId: 1, cantidad: 2 },
  { productoId: 4, cantidad: 1 }
];

// 6. Generar detalle con .map()
interface DetalleCompra {
  nombre: string;
  cantidad: number;
  subtotal: number;
}

const detallePedido: DetalleCompra[] = [];
for (const item of carrito) {
  const prod = buscarProductoPorId(catalogo, item.productoId);
  if (prod) {
    detallePedido.push({
      nombre: prod.nombre,
      cantidad: item.cantidad,
      subtotal: prod.precio * item.cantidad
    });
  }
}

const detalleFormateado = detallePedido.map(
  (d: DetalleCompra) => `${d.nombre} x${d.cantidad} -> $${d.subtotal.toFixed(2)}`
);

// 7. Calcular total con .reduce()
const totalPagar: number = detallePedido.reduce(
  (acumulado: number, actual: DetalleCompra) => acumulado + actual.subtotal,
  0
);

// 8. Descontar unidades compradas con .forEach()
carrito.forEach((item: ItemCarrito) => {
  const prod = buscarProductoPorId(catalogo, item.productoId);
  if (prod && prod.stock >= item.cantidad) {
    prod.stock -= item.cantidad;
  }
});

console.log("Detalle del pedido:", detalleFormateado);
console.log(`Total a pagar: $${totalPagar.toFixed(2)}`);
console.log("Existencias actualizadas:", catalogo);