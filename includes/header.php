<header class="header-pages">

    <div class="logo">
        <a href="/index.php">
            <img src="/assets/images/logo-baap5.png"
                 alt="Logo BAAP">
        </a>
    </div>

    <nav>
        <ul class="menu">

            <li><a href="/index.php">Início</a></li>
            <li><a href="/pages/sobre.php">Sobre</a></li>
            <li><a href="/index.php#solucao">Solução</a></li>

            <li class="dropdown">
                <a href="#" id="menuFuncionalidades">
                    Funcionalidades ▾
                </a>

                <ul class="dropdown-menu"
                    id="submenuFuncionalidades">

                    <li>
                        <a href="/pages/monitoramento.php">
                            Monitoramento
                        </a>
                    </li>

                    <li>
                        <a href="/pages/caronas.php">
                            Caronas
                        </a>
                    </li>

                </ul>
            </li>

            <li><a href="/pages/equipe.php">Equipe</a></li>
            <li><a href="/pages/contato.php">Contato</a></li>

            <?php if (isset($_SESSION['usuario_id'])): ?>

                <li><a href="/auth/logout.php">Sair</a></li>

            <?php else: ?>

                <li><a href="/pages/login.php">Entrar</a></li>
                <li><a href="/pages/cadastro.php">Cadastrar</a></li>

            <?php endif; ?>

        </ul>
    </nav>

</header>