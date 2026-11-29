const productos: string[] = ["Arroz", "Azúcar", "Café", "Aceite"];

// Si luego agregas más con productos.push("Frijoles"), for...of los recorre igual
for (const producto of productos) {
  console.log(`Producto en inventario: ${producto}`);
}