const botaoMenu = document.getElementById("menuFuncionalidades");
const submenu = document.getElementById("submenuFuncionalidades");

if (botaoMenu && submenu) {

    botaoMenu.addEventListener("click", function(e) {

        e.preventDefault();

        submenu.classList.toggle("show");

    });

}