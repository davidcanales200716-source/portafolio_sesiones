const estudiantes: string[] = ["Sofía", "Diego", "Valeria", "Mateo"];

for (let i: number = 0; i < estudiantes.length; i++) {
  const numeroLista: number = i + 1;
  console.log(`${numeroLista}. ${estudiantes[i]}`);
}