// let nota = Number(prompt("Digite a sua note: "))

// if (nota >= 6) {
//    // bloco de código -> true
//    alert("Aprovado!")

// } else if (nota >= 4) {
//    alert("Recuperação!")
   
// }else {
//    alert("Reprovado!")
//    // bloco de código -> caso/false (se não é true é else)
// }

// let idade = Number(prompt("Informe a sua idade"))

// if (idade <= 12) {
//    alert("Criança")

// } else if (idade <= 18) {
// alert("Adolescente")

// } else if (idade <= 60){
//    alert("Adulto")

// } else {
//    alert("Idoso")
// }

// let valor = Number(prompt("Informe o valor da compra: "))

// if (valor <= 100) {
//    alert("Sem desconto!")

// } else if (valor <= 299.99){   
//    alert("10% de desconto!")

// }else if (valor <= 499.99){
//    alert("20% de desconto!")

// }else {
//    alert("30% de desconto!")
// }


// let valor = Number(prompt("Informe o valor da compra: "))

// if (valor <= 100) {
//    alert("Sem desconto!")

// } else if (valor <= 299.99){   
//    let valor_total = valor * 0.9
//    alert(`10% de desconto! ${valor_total}`)

// }else if (valor <= 499.99){
//    let valor_total = valor * 0.8
//    alert(`20% de desconto! ${valor_total}`)

// }else {
//    let valor_total = valor * 0.7
//    alert(`30% de desconto! ${valor_total}`)
// }

let valor_C = Number(prompt("Informe o valor total da compra: "))
let desconto = Number(prompt("Indique o valor de desconto de 0 a 100: "))

if (desconto <= 100){
   alert(`Valor com desconto: ${valor_C - (valor_C * desconto/100)}`)
} else {
   alert("Digite apenas descontos até 100%")
}

