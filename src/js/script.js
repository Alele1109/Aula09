// FUNÇÃO TROCAR

function trocar(cor){
    document.body.style.background=cor;
}
 
// FUNÇÃO SLIDE SHOW
 
let imagens=[

    "src/assets/corinthians.jpg",
    "src/assets/simbolo.jpg",
    "src/assets/camisa.jpg"
]

// DECLARANDO A VARIAVEIS
 
let i=0;

let tempo=5000; //milisegundos
 
// função
 
function slideShow(){
    document.getElementById("image").src=imagens[i];
    i++;
    if(i == imagens.length){
         i=0;
    }
    setTimeout(slideShow,tempo)   
}
slideShow();
 