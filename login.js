document.getElementById("formLogin").addEventListener("submit", function(event) {
    event.preventDefault();

    var usuario = document.getElementById("usuario").value;
    var senha = document.getElementById("senha").value;
    var mensagemErro = document.getElementById("mensagemErro");

    if (usuario === "admin" && senha === "1234") {
        localStorage.setItem("usuarioLogado", usuario);
        window.location.href = "dashboard.html";
    } else {
        mensagemErro.textContent = "Usuário ou senha incorretos!";
    }
});
