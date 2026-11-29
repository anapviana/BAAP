document.addEventListener("DOMContentLoaded", () => {
    const formCadastro = document.getElementById("formCadastro");
    if (!formCadastro) return;

    formCadastro.addEventListener("submit", (event) => {
        event.preventDefault();

        const nome = document.getElementById("nomeCompleto").value.trim();
        const instituicao = document.getElementById("instituicao").value.trim();
        const ra = document.getElementById("raMatricula").value.trim();
        const email = document.getElementById("emailCadastro").value.trim().toLowerCase();
        const perfil = document.getElementById("perfilUso").value;
        const senha = document.getElementById("senhaCadastro").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;

        const dominiosAceitos = [".edu", ".edu.br", ".gov.br"];
        const emailValido = dominiosAceitos.some((dominio) => email.endsWith(dominio));

        if (!emailValido) {
            alert("Use um e-mail institucional válido (ex.: .edu.br ou .gov.br) para validar sua conta.");
            return;
        }

        if (senha.length < 6) {
            alert("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        if (senha !== confirmarSenha) {
            alert("As senhas não coincidem.");
            return;
        }

        const usuarios = JSON.parse(localStorage.getItem("baapUsuarios") || "[]");

        if (usuarios.some((u) => u.email === email)) {
            alert("Este e-mail institucional já está cadastrado.");
            return;
        }

        usuarios.push({ nome, instituicao, ra, email, perfil, senha });
        localStorage.setItem("baapUsuarios", JSON.stringify(usuarios));

        alert("Cadastro realizado com sucesso! Faça login para continuar.");
        window.location.href = "login.html";
    });
});
