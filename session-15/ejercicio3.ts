function identidad<T>(valor: T): T {
  return valor;
}

// Llamadas con tipo inferido
const duiInferido = identidad("04567890-1");
const carnetInferido = identidad(20260145);
const solvenciaInferida = identidad(true);

// Llamadas con tipo explícito
const duiExplicito = identidad<string>("09876543-2");
const carnetExplicito = identidad<number>(20260312);
const solvenciaExplicita = identidad<boolean>(false);

console.log("Inferidos:", duiInferido, carnetInferido, solvenciaInferida);
console.log("Explícitos:", duiExplicito, carnetExplicito, solvenciaExplicita);