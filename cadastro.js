if (!localStorage.getItem("usuarioLogado")) {
    window.location.href = "index.html";
}

document.getElementById("btnSair").addEventListener("click", function() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
});

document.getElementById("formAluno").addEventListener("submit", function(event) {
    event.preventDefault();

    var alunos = JSON.parse(localStorage.getItem("alunos")) || [];
    var ra = document.getElementById("ra").value.trim();

    var existe = alunos.some(function(aluno) {
        return aluno.ra.toLowerCase() === ra.toLowerCase();
    });

    if (existe) {
        document.getElementById("mensagem").textContent = "Já existe um aluno cadastrado com esse RA.";
        return;
    }

    var aluno = {
        nome: document.getElementById("nome").value.trim(),
        ra: ra,
        email: document.getElementById("email").value.trim(),
        curso: document.getElementById("curso").value.trim()
    };

    alunos.push(aluno);
    localStorage.setItem("alunos", JSON.stringify(alunos));
    document.getElementById("formAluno").reset();
    document.getElementById("mensagem").textContent = "Aluno cadastrado com sucesso!";
});
