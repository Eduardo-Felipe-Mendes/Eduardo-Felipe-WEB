const typed = new Typed(".multiple-text", {
    strings:[
        "estudioso",
        "leitor",
        "amador",
   
       

        
    ],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop: true,
  
});


const nome = "EDUARDO";
let idade = 21
var cpf = 746746746

document.getElementById('nome').textContent = nome;
document.getElementById('idade').textContent = "idade:" + idade;


function adicionar(){
    idade++;
document.getElementById('idade').textContent = "idade:" + idade;
}

console.log("DADOS DO USUARIO\n")
console.log("nome")
console.log("cpf")