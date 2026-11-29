// Declaración insegura (arreglo de unión):
let respuestaInsegura: (string | number)[] = [200, "OK"];
respuestaInsegura = ["OK", 200]; // Permitido aunque invierte el orden
respuestaInsegura.push(404); // Permitido aunque agrega un elemento extra

// Corrección con tupla estricta:
type RespuestaServidor = [number, string];

const respuestaSegura: RespuestaServidor = [200, "OK"];

// Si intentas hacer esto, TypeScript marca error en compilación:
// const malaRespuesta: RespuestaServidor = ["OK", 200]; // Error de tipos
// respuestaSegura.push("extra"); // Error: Argument of type 'string' is not assignable to parameter of type 'never' (o longitud fija en readonly)

console.log("Respuesta estricta:", respuestaSegura[0], "-", respuestaSegura[1]);