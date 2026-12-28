// Dia 4: repetições com for
// Somando as horas da semana sem repetir código
let horasDaSemana = [8, 8, 10, 7, 8];let total = 0;
for (let i = 0; i < horasDaSemana.length; i++) {
    total = total + horasDaSemana[i];
    console.log("Dia " + (i + 1) + ": " + horasDaSemana[i] + "h, total parcial: " + total + "h");

}
console.log("Total da semana: " + total + " horas");