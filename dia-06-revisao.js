function equivalente(horas, acrescimo) {
    return horas * (1 + acrescimo);
}

const extras = [
    { dia: "sabado", horas: 8, acrescimo: 0.5 },
    { dia: "domingo", horas: 8, acrescimo: 1 },
    { dia: "dia normal", horas: 2, acrescimo: 0.5 },
];

let total = 0;
for (const e of extras) {
    const eq = equivalente(e.horas, e.acrescimo);
    total += eq;
    console.log(e.dia + ": " + e.horas + "h -> " + eq + "h comuns");
}
console.log("Total equivalente: " + total + "h");