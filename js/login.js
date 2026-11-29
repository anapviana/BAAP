document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("formLogin");
    if (!formLogin) return;

    formLogin.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("emailInstitucional").value.trim().toLowerCase();
        const senha = document.getElementById("senha").value;

        const usuarios = JSON.parse(localStorage.getItem("baapUsuarios") || "[]");
        const usuarioEncontrado = usuarios.find(
            (u) => u.email === email && u.senha === senha
        );

        if (!usuarioEncontrado) {
            alert("E-mail institucional ou senha inválidos. Verifique seus dados ou cadastre-se.");
            return;
        }

        sessionStorage.setItem("baapUsuarioLogado", JSON.stringify(usuarioEncontrado));
        alert(`Bem-vindo(a), ${usuarioEncontrado.nome}!`);
        window.location.href = "caronas.html";
    });
});
