let produto;

do {
    produto = prompt("Cadastre o nome do produto (mínimo 3 caracteres):");
    
    // Verificamos se o usuário digitou algo E se tem menos de 3 letras
    if (produto == null || produto.length < 3) {
        alert("Nome inválido. O produto deve ter no mínimo 3 caracteres");
    }
} while (produto == null || produto.length < 3);

alert("Produto '" + produto + "' cadastrado com sucesso!");