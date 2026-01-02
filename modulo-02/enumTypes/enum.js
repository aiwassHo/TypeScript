// Exemplo 01 - Numeric Enums (Enums Numérico)
var Idioma;
(function (Idioma) {
    Idioma[Idioma["Portugues"] = 0] = "Portugues";
    Idioma[Idioma["Espanhol"] = 1] = "Espanhol";
    Idioma[Idioma["Ingles"] = 2] = "Ingles";
    Idioma[Idioma["Frances"] = 3] = "Frances";
})(Idioma || (Idioma = {}));
console.log(Idioma);
// Exemplo 02 - String Enums
var Dias;
(function (Dias) {
    Dias["Segunda"] = "SEG";
    Dias["Terca"] = "TER";
    Dias["Quarta"] = "QUA";
    Dias["Quinta"] = "QUI";
    Dias["Sexta"] = "SEX";
    Dias["Sabado"] = "SAB";
    Dias["Domingo"] = "DOM";
})(Dias || (Dias = {}));
console.log(Dias);
function comida(c) {
    return 'Comidas muito apetitosas!';
}
console.log(comida(2 /* Comida.Pizza */));
console.log(comida(4 /* Comida.Churrasco */));
console.log(comida(1 /* Comida.Massa */));
// Exemplo 04 - Quando usar Enum?
var Tarefa;
(function (Tarefa) {
    Tarefa[Tarefa["Todo"] = 0] = "Todo";
    Tarefa[Tarefa["Progress"] = 1] = "Progress";
    Tarefa[Tarefa["Done"] = 2] = "Done";
})(Tarefa || (Tarefa = {}));
var concluidaTarefa = {
    id: 1,
    status: Tarefa.Done,
    descricao: 'Parabéns! Tarefa concluída com sucesso!',
};
if (concluidaTarefa.status == Tarefa.Done) {
    console.log('Enviar e-mail: Tarefa concluída!');
}
