let i = 0;
let soma = 0;


do {
    let numero = parseFloat(prompt("digita um número aí perninha de salsicha"));
    if (!isNaN(numero)){
    soma += numero;
    }
    i = prompt("Quer digitar outro número?(s/n)")
} while ( i === "s" || i === "S" );
alert(`A soma total é ${soma}`);