let secreto = 7;
let palpite;
let i = 0;

do {
    palpite = parseInt(prompt("Adivinhe o número secreto (1 a 10):"));
    i++;

    if (palpite !== secreto) {
        alert("Errado! Tente novamente.");
    }

} while (palpite !== secreto); 
alert(`Parabéns! Você acertou em ${i} tentativas.`);