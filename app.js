//Introdução ao JavaScript PARTE -1

console.log("JavaScript funcionando!");

/*
console.log("Primeira mensagem.");
console.log("Segunda menssagem.");
console.log("Terceira mensagem.");


//Mostrar um mensagem no console
console.log("Olá!");

//Valore e tipos de dados

//String
console.log("Mouse");
console.log("Olá!");
console.log("120");
console.log("Uma string é uma sequência de caracteres. Pode ser escrita entre aspas simples ou duplas.")

//Number

console.log(120); //Número inteiro
console.log(49.90); // Número com parte decimal
console.log(-5); // Número negativo
console.log("120"); // Texto

//Boolean

console.log(true); //Booleano
console.log(false); //Booleano
console.log("false"); //Texto

//Variáveis e Constantes
// = é atribuição
const produto = "Mouse"; //Cria a constante e armazena texto Mouse

console.log(produto); // Valor da variável
console.log("produto");// Valor do Texto literal

let preco = 10; //Cria variavel e armazena 10

console.log(preco);
console.log("preco");


// Declarar, inicializar e reatribuir

let qtd; // Declaração
qtd = 2; // Inicialização

console.log(qtd);

qtd = "oito"; //Reatribuir

console.log(qtd);

const data = "quarta-feira";

console.log(data);

data = "quinta-feira"; // Erro devido a ser constante


const nomeProduto = "Mouse"; // camelCase 
// //primeira palavra minuscula segunda /maiuscula
const precoUnitario = 50.00;
let quantidadeComprada = 2;



//Consultar o tipo do dado

console.log(typeof "Mouse");
console.log(typeof 50);
console.log(typeof true);

const produto = "Mouse";
const preco = 50;
const disponivel = true;

console.log(typeof produto);
console.log(typeof preco);
console.log(typeof disponivel);



// Textos e números sao diferentes

const numero = 10; //Number
const texto = "10"; //String

console.log(typeof numero); //Retorna Number
console.log(typeof texto); // Retorna String
console.log(numero + 5); // Retorna 10 + 5 => 15
console.log(texto + 5); // 105 concatenando 10 e 5


// tipo nao pertence a variavel, pertence ao valor

let resposta = 10;
console.log(typeof resposta); // Number

resposta = "oito";
console.log(typeof resposta); // String


// tipo Undefined e null

// tipo Undefined

let nome;
console.log(nome); // Undefined
console.log(typeof nome); // Undefined

const mensagem = "";
console.log(mensagem);
console.log(typeof mensagem); // String

// tipo null

let produtoSelecionando = null;
console.log(produtoSelecionando); // Null
console.log(typeof produtoSelecionando); // Object


// Interação com o usuário
// mensagem em janela - alert()

alert("Bem-Vindo ao Catálogo!"); 

const produto = "Mouse";
alert(produto);
alert("Produto selecionado: " + produto);
alert(`Produto selecionado: ${produto}`);

//perguntar em janela - prompt()

const nome = prompt("Qual é o seu nome?");
alert("Olá " + nome + "!");
alert(`Olá ${nome}!`);
console.log(typeof nome);



// Converter Texto em Numero
//Number()

const resposta = prompt("Digite uma quantidade:")
const quantidade = Number(resposta);

console.log(resposta);
console.log(typeof resposta);
console.log(quantidade);
console.log(typeof quantidade);



// Operadorer aritimetico

console.log(10 + 2); //soma numeros
console.log(10 - 2); // subtração numeros
console.log(10 * 2); // multiplicação numeros
console.log(10 / 2); // divisao numeros
console.log(10 % 3); // resto divisao


// Ordem das operações
//(), * ou /, + ou - 

console.log(10 + 2 * 3); //16 = 2*3 +10 
console.log((10 + 2)*3); //36 = 10+2 *3



// Alterar valor atual

let quantidade = 2;
console.log(quantidade);

quantidade = quantidade + 1;

console.log(quantidade);



// Pratica

const nome = prompt("Digite seu nome:");
const produto = prompt("Digite um produto:");
const resposta = prompt("Quantas unidades?");
const quantidade = Number(resposta);

const precoUnitario = 50;
const total = precoUnitario * quantidade;

console.log("Nome: " + nome);
console.log("Produto: " + produto);
console.log("Quantidade: " + quantidade);
console.log("Tipo da quantidade: " + typeof quantidade);
console.log("Total: R$ " + total);

alert(`Olá ${nome}, levando ${quantidade} ${produto}, o total é R$ ${total}`);

// Converter nao é validar

console.log(Number("3")); // 3 number
console.log(Number("")); // 0 number
console.log(Number(" ")); // 0 number
console.log(Number(null)); // 0 number
console.log(Number("abc")); // NaN
console.log(Number("1,5")); // NaN
console.log(Number("1.5")); // 1.5 number
console.log(Number("-2")); // -2 number

console.log(typeof NaN); // number



//Introdução ao JavaScript PARTE -2

const quantidade =3;
const estoque = 5;
const podeComprar = quantidade <= estoque;
console.log(podeComprar);
console.log(typeof podeComprar);

console.log("-------------------------")

const numero = 2;
const letras = "2";
console.log(typeof numero);
console.log(typeof letras);
console.log(numero == letras); // 2 texto 2 numero mesmo valor 
console.log(numero === letras); // tipo diferentes

console.log("-------------------------")

const quantidade = 5;
console.log(quantidade > 5); // false nao é maior
console.log(quantidade < 5); // false nao é menor
console.log(quantidade >= 5); // true não é maior mas é igual
console.log(quantidade <= 5); // true não menor mas é igual
console.log("10" < "2"); // true
console.log(10 < 2); // false 10 é maior que 2

console.log("-------------------------")


// Estrutura condicional if

const estoque = 5;
const quantidade = 3;
if(quantidade >= estoque){
    console.log("Há unidades suficientes.");
}
console.log("Consulta encerrada");

console.log("-------------------------")

// Estrutura condicional if e else

const estoque = 5;
const quantidade = 3;
if(quantidade >= estoque){
    console.log("Há unidades suficientes.");
}else{
    console.log("Estoque insuficiente!")
}
console.log("Consulta encerrada");

console.log("-------------------------")


// Estrutura condicional else if

const quantidade = 8;
let desconto = 0;

if (quantidade >= 15){
    desconto = 0.15;
}else if(quantidade >= 10){
    desconto = 0.10;
}else{
    desconto = 0;
}
console.log(desconto);
console.log("Desconto: " + desconto * 100 + "%");
console.log(`Desconto: ${desconto*100}%`);



// Escopo das variáveis

const preco = 50; // const global
let total = preco; // variavel global


if (preco >= 50){
    const desconto = 5; // constante ou variavel local
    total = preco - desconto;
    console.log(`Desconto: ${desconto}`);
}
console.log(`Total:${total}`);
console.log(`Preço: ${preco}`);
console.log(`Desconto: ${desconto}`);// Error devido a ser declarada somente na condicional



// Operadores Lógiocos  E(&&) OU(||) e (!)Negação
// Operador && e Negação

const quantidade = 3;
const estoque = 5;

const aceita = quantidade > 0 && quantidade <= estoque;
console.log(quantidade);
console.log(estoque);
console.log(aceita);
console.log(!aceita); // Negação da resposta



// Operador OU
// teste com usuario respondendo como string(padrão)

const opcao = prompt("escolha 1 = mouse ou 2 = teclado:");
if (opcao === "1" || opcao === "2"){
    alert("Opção aceita.");
}else{
    alert("Opção não aceita.")
}
console.log(opcao);
console.log(typeof opcao);

//Convertido com Number para aceitar Numeros

let opcao = prompt("escolha 1 = mouse ou 2 = teclado:");
opcao = Number(opcao);
if (opcao === 1 || opcao === 2){
    alert("Opção aceita.");
}else{
    alert("Opção não aceita.")
}
console.log(opcao);
console.log(typeof opcao);



// Metodo trim() - remove espaços

const resposta = prompt("Digite seu nome:");
if (resposta === null || resposta.trim()=== ""){
    alert("Nenhum nome foi informado!");
}else{
    alert("Olá " + resposta.trim() + "!");
}





//NaN - Not a Neumber
//infinity - Valor númerico infinito

// Teste de verificação


const valor = Number("abc");
console.log(typeof valor); //number
console.log(valor); // NaN
console.log(Number.isNaN(valor)); // true
console.log(Number.isFinite(valor)); //falso
console.log(Number.isInteger(3)); // true
console.log(Number.isInteger(2.5)); // false
console.log(Number.isInteger(-2)); // true
console.log(Number.isInteger("3")); // false



// Teste de verificação com validação de usuario

const resposta = prompt("Informe uma quantidade inteira:");
if(resposta === null){
    alert("Operação cancelada.")
}else if(resposta.trim() === ""){
    alert("Informe uma quantidade!")
}else{
    const quantidade = Number(resposta);
    if (Number.isNaN(quantidade)){
        alert("Digite um numero válido!");
    }else if (!Number.isFinite(quantidade)){
        alert("O número precisa ser finito!");
    }else if(!Number.isInteger(quantidade) || quantidade <= 0){
        alert("Informe um número inteiro e positivo!");
    }else{
        alert("Quantidade aceita: " + quantidade);
    }
}


// Validar um preço


const resposta = prompt("Preço unitário (ex: 19.90):");
if(resposta === null){
    alert("Operação Cancelada!");
} else if(resposta.trim() === ""){
    alert("Informe um preço válido!");
}else{
    const preco = Number(resposta);
    if(!Number.isFinite(preco) || preco <= 0){
        alert("Informe um preço positivo com ponto decimal!");
    }else{
        alert("Preço aceito: R$ " + preco);
    }
}

*/



