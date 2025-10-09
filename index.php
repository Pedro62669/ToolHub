<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>ToolHub - Suas Ferramentas de Trabalho</title>
    <meta name="description" content="Encontre e baixe rapidamente as melhores ferramentas de software para seu fluxo de trabalho. Sistema completo com categorização e links diretos para download.">
    <meta name="author" content="ToolHub">
    <meta name="keywords" content="ferramentas, software, download, desenvolvimento, design, produtividade, trabalho">
    
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="header-content">
                <a href="index.php" class="logo">
                    <div class="logo-icon">🛠️</div>
                    <div class="logo-text">
                        <h1>ToolHub</h1>
                        <p>Suas ferramentas de trabalho</p>
                    </div>
                </a>
                
                <nav class="nav">
                    <a href="index.php" class="nav-link nav-link-active">
                        <span class="icon">🏠</span>
                        <span>Início</span>
                    </a>
                    <a href="admin.php" class="nav-link">
                        <span class="icon">⚙️</span>
                        <span>Admin</span>
                    </a>
                </nav>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main">
        <div class="container">
            <!-- Hero Section -->
            <div class="hero">
                <h1 class="hero-title">Suas Ferramentas de Trabalho</h1>
                <p class="hero-subtitle">Encontre e baixe rapidamente as melhores ferramentas para seu fluxo de trabalho</p>
            </div>

            <!-- Navigation Tabs -->
            <div class="nav-tabs">
                <button class="nav-tab nav-tab-active" data-tab="downloads">
                    <span class="tab-icon">⬇️</span>
                    <span class="tab-text">Downloads</span>
                </button>
                <button class="nav-tab" data-tab="webtools">
                    <span class="tab-icon">🌐</span>
                    <span class="tab-text">Web Tools</span>
                </button>
            </div>

            <!-- Search Bar -->
            <div class="search-container">
                <div class="search-box">
                    <span class="search-icon">🔍</span>
                    <input type="text" id="searchInput" placeholder="Buscar ferramentas..." class="search-input">
                </div>
            </div>

            <!-- Downloads Tab Content -->
            <div id="downloadsTab" class="tab-content tab-content-active">
                <!-- Popular Tools Section -->
                <section id="popularSection" class="popular-section">
                    <h2 class="section-title">
                        <span class="section-icon">⭐</span>
                        Ferramentas Populares
                    </h2>
                    <div id="popularTools" class="tools-grid">
                        <!-- Popular tools will be loaded here -->
                    </div>
                </section>

                <!-- Category Filter -->
                <div class="category-filter">
                    <button class="category-btn category-btn-active" data-category="">
                        <span class="category-icon">📁</span>
                        <span class="category-text">Todas (<span id="totalCount">0</span>)</span>
                    </button>
                    <!-- Categories will be loaded here -->
                </div>

                <!-- Tools Grid -->
                <div id="toolsGrid" class="tools-grid">
                    <!-- Tools will be loaded here -->
                </div>

                <!-- No Results -->
                <div id="noResults" class="no-results" style="display: none;">
                    <div class="no-results-icon">🔍</div>
                    <h3 class="no-results-title">Nenhuma ferramenta encontrada</h3>
                    <p class="no-results-text">Tente ajustar sua busca ou filtros</p>
                </div>
            </div>

            <!-- Web Tools Tab Content -->
            <div id="webtoolsTab" class="tab-content">
                <!-- Web Tools Categories -->
                <div class="webtools-categories">
                    <div class="webtools-category" data-webtool="text-tools">
                        <div class="webtool-card">
                            <div class="webtool-icon">📝</div>
                            <h3 class="webtool-title">Ferramentas de Texto</h3>
                            <p class="webtool-description">Contador de caracteres, formatação, conversões</p>
                        </div>
                    </div>
                    <div class="webtools-category" data-webtool="image-tools">
                        <div class="webtool-card">
                            <div class="webtool-icon">🖼️</div>
                            <h3 class="webtool-title">Ferramentas de Imagem</h3>
                            <p class="webtool-description">Redimensionar, converter, otimizar imagens</p>
                        </div>
                    </div>
                    <div class="webtools-category" data-webtool="code-tools">
                        <div class="webtool-card">
                            <div class="webtool-icon">💻</div>
                            <h3 class="webtool-title">Ferramentas de Código</h3>
                            <p class="webtool-description">Formatadores, validadores, conversores</p>
                        </div>
                    </div>
                    <div class="webtools-category" data-webtool="pdf-tools">
                        <div class="webtool-card">
                            <div class="webtool-icon">📄</div>
                            <h3 class="webtool-title">Ferramentas PDF</h3>
                            <p class="webtool-description">Juntar, dividir, extrair texto de PDFs</p>
                        </div>
                    </div>
                    <div class="webtools-category" data-webtool="utility-tools">
                        <div class="webtool-card">
                            <div class="webtool-icon">🔧</div>
                            <h3 class="webtool-title">Utilitários</h3>
                            <p class="webtool-description">Geradores, calculadoras, conversores</p>
                        </div>
                    </div>
                    <div class="webtools-category" data-webtool="youtube-tools">
                        <div class="webtool-card">
                            <div class="webtool-icon">📺</div>
                            <h3 class="webtool-title">YouTube Downloader</h3>
                            <p class="webtool-description">Baixe vídeos do YouTube em diferentes formatos</p>
                        </div>
                    </div>
                </div>

                <!-- Web Tool Interface -->
                <div id="webtoolInterface" class="webtool-interface" style="display: none;">
                    <div class="webtool-header">
                        <button id="backToCategories" class="btn btn-outline">
                            <span class="icon">←</span>
                            <span>Voltar</span>
                        </button>
                        <h2 id="webtoolTitle" class="webtool-interface-title"></h2>
                    </div>
                    <div id="webtoolContent" class="webtool-content">
                        <!-- Tool content will be loaded here -->
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Loading Spinner -->
    <div id="loading" class="loading">
        <div class="spinner"></div>
    </div>

    <script src="assets/js/init.js"></script>
    <script src="assets/js/theme-manager.js"></script>
    <script src="assets/js/app.js"></script>
    <script src="assets/js/webtools.js"></script>
</body>
</html>
