document.addEventListener("DOMContentLoaded", () => {
    const usuarioJSON = sessionStorage.getItem("baapUsuarioLogado");
    if (!usuarioJSON) return;

    const usuario = JSON.parse(usuarioJSON);
    const navLista = document.querySelector("header nav ul");
    if (!navLista) return;

    navLista.querySelectorAll("a").forEach((link) => {
        const href = link.getAttribute("href") || "";
        if (href.includes("login.html") || href.includes("cadastro.html")) {
            link.parentElement.remove();
        }
    });

    const primeiroNome = usuario.nome ? usuario.nome.split(" ")[0] : usuario.email;
    const itemUsuario = document.createElement("li");
    itemUsuario.innerHTML = `<a href="#" id="btnSair">Olá, ${primeiroNome} (Sair)</a>`;
    navLista.appendChild(itemUsuario);

    document.getElementById("btnSair").addEventListener("click", (event) => {
        event.preventDefault();
        sessionStorage.removeItem("baapUsuarioLogado");
        const estaEmPages = window.location.pathname.includes("/pages/");
        window.location.href = estaEmPages ? "login.html" : "pages/login.html";
    });
});
