const esNumeroPar = (numeroLista: number): boolean => {
    return numeroLista % 2 === 0;
};

// Pruebas con diferentes números de lista
const numerosEvaluados: number[] = [4, 7, 12, 19];

for (const numero of numerosEvaluados) {
    if (esNumeroPar(numero)) {
        console.log(`El número de lista ${numero} es PAR. Pertenece al Equipo A.`);
    } else {
        console.log(`El número de lista ${numero} es IMPAR. Pertenece al Equipo B.`);
    }
}