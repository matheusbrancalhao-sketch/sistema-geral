if (!localStorage.getItem("usuarioLogado")) {
    window.location.href = "index.html";
}

document.getElementById("boasVindas").textContent =
    "Olá, " + localStorage.getItem("usuarioLogado");

var alunos = JSON.parse(localStorage.getItem("alunos")) || [];
document.getElementById("totalAlunos").textContent = alunos.length;

document.getElementById("btnSair").addEventListener("click", function() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
});
