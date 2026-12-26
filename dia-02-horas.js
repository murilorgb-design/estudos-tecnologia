// Dia 2 - Meu primeiro programa em JavaScript
// Calculando as horas de um dia de trabalho

let entradaManha = 7;
let saidaManha = 11;
let entradaTarde = 13;
let saidaTarde = 17;

let horasManha = saidaManha - entradaManha;
let horasTarde = saidaTarde - entradaTarde;
let total = horasManha + horasTarde;

console.log("Horas da manhã: " + horasManha);
console.log("Horas da tarde: " + horasTarde);
console.log("Total do dia: " + total + " horas");
