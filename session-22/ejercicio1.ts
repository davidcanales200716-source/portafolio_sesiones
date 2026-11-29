type Coordenada = [number, number];

const parqueCentralSanMiguel: Coordenada = [13.4833, -88.1833];

console.log("Latitud:", parqueCentralSanMiguel[0]);
console.log("Longitud:", parqueCentralSanMiguel[1]);

// Pruebas de error en el compilador de TypeScript (dejar comentadas para que compile):
// 1) Agregar un tercer valor:
// const invalidaLongitud: Coordenada = [13.4833, -88.1833, 120]; // Error: Source has 3 element(s) but target allows only 2.
// 2) Cambiar el orden / poner texto:
// const ordenInvertido: Coordenada = ["13.4833", -88.1833]; // Error: Type 'string' is not assignable to type 'number'.

// Análisis: TypeScript rechaza en compilación cualquier tupla que tenga más o menos de 2 elementos
// o cuyo tipo en cada posición no coincida con `number`.