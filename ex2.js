var valorDeP = document.getElementById("dia").textContent;
console.log(valorDeP);
var seletor = document.querySelector('p').textContent;
var todosSeletores = document.querySelectorAll('p').textContent;

alert("Valor de seletores: "+ seletor);
alert("Valor de todos Seletores "+ todosSeletores);

function enviar(){
var nome= document.getElementById("nome").textContent;
var senha= document.getElementById("senha").textContent;
alert("nome:" + nome + "e senha" + senha);
}
