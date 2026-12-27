// Dia 3 - Condicoes com if/else
// Se o total do dia passar de 8 horas, o que passou e hora extra.
// A hora de almoco/descanso nao conta no total.

let totalDia = 10;
let horasExtras;

if (totalDia > 8) {
  horasExtras = totalDia - 8;
} else {
  horasExtras = 0;
}

console.log("Total do dia: " + totalDia + " horas");
console.log("Horas extras: " + horasExtras);
