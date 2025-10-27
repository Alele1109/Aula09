alert("Saibam mais sobre o Quiz")


const perguntas= [
 {
        pergunta:"Pergunta numero 1?\n Opcao A) A\n Opcao B) B\n Opcao C) C\n ",
        resposta:"A"
 },
 {
        pergunta:"Pergunta numero 2?\n Opcao A) A\n Opcao B) B\n Opcao C) C\n ",
        resposta:"B"
 },
 {
        pergunta:"Pergunta numero 3?\n Opcao A) A\n Opcao B) B\n Opcao C) C\n ",
        resposta:"C"
 },
];

// Declarando acertos que recebe 
let acertos = 0;
// criando laço de repetição para verificar as perguntas
for(let i=0; i<perguntas.length;i++){
    const respostaUsuario=prompt(perguntas[i].pergunta);

    if(respostaUsuario.toLowerCase() === perguntas[i].pergunta.toLowerCase()){
        acertos++;
    }
}
document.getElementById("msg").innerHTML=(`Você acertou ${acertos} de ${perguntas.length} perguntas`);