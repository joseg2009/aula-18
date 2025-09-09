// Emquanto (While)

let numero = 10

//Equnto a condição for verdadeira 
while (numero >= 6 ) {
    console.log("Aprovado")
    numero = Number(prompt("digite outro numero"))
}
console.log("Reprovado")


//Sorveteria gelado
let continuar = "s"
let pedido = ""

while (continuar === "s") {
    let novo = prompt("digite o sabor do sorvete")
    //acumulando
    pedido = pedido + "\n " + novo
    continuar = prompt("continuar (s/n)")
    
}

console.log("seu pedido " + pedido)