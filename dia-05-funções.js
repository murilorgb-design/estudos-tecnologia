// Dia 5: funções
// Uma conta escrita uma vez, reutilizada quantas vezes precisar
function horasDoTurno(entrada, saída) {
    return saida - entrada;
}
let manha = horasDoTurno(7, 11);
let tarde = horasDoTurno(13, 17);

console.log("Manhã: " + manha + " horas");
console.log("Tarde: " + tarde + " horas");
console.log("Total do dia: " + (manha + tarde) + " horas");