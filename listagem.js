if (!localStorage.getItem("usuarioLogado")) {
    window.location.href = "index.html";
}

document.getElementById("btnSair").addEventListener("click", function() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
});

function carregarAlunos() {
    var alunos = JSON.parse(localStorage.getItem("alunos")) || [];
    var lista = document.getElementById("listaAlunos");
    var semAlunos = document.getElementById("semAlunos");

    lista.innerHTML = "";

    if (alunos.length === 0) {
        semAlunos.style.display = "block";
        return;
    }

    semAlunos.style.display = "none";

    alunos.forEach(function(aluno, indice) {
        var linha = document.createElement("tr");

        [aluno.nome, aluno.ra, aluno.email, aluno.curso].forEach(function(valor) {
            var coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        var colunaAcao = document.createElement("td");
        var botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.className = "btn-excluir";
        botao.addEventListener("click", function() {
            if (confirm("Deseja excluir este aluno?")) {
                alunos.splice(indice, 1);
                localStorage.setItem("alunos", JSON.stringify(alunos));
                carregarAlunos();
            }
        });
        colunaAcao.appendChild(botao);
        linha.appendChild(colunaAcao);
        lista.appendChild(linha);
    });
}

carregarAlunos();
