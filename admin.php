<?php
// Configurações de segurança
ini_set('session.cookie_httponly', 1);
ini_set('session.cookie_secure', 0); // Altere para 1 se usar HTTPS
ini_set('session.use_strict_mode', 1);

session_start();

// Verificar se está logado
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

// Timeout de sessão (30 minutos de inatividade)
$timeout_duration = 1800;
if (isset($_SESSION['last_activity']) && (time() - $_SESSION['last_activity']) > $timeout_duration) {
    session_unset();
    session_destroy();
    header('Location: login.php?timeout=1');
    exit;
}
$_SESSION['last_activity'] = time();
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Admin - ToolHub</title>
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
                    <a href="index.php" class="nav-link">
                        <span class="icon">🏠</span>
                        <span>Voltar ao site</span>
                    </a>
                    <button id="newToolBtn" class="btn btn-primary">
                        <span class="icon">➕</span>
                        <span>Nova Ferramenta</span>
                    </button>
                    <a href="logout.php" class="btn btn-outline" style="color: var(--destructive);">
                        <span class="icon">🚪</span>
                        <span>Sair</span>
                    </a>
                </nav>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main">
        <div class="container">
            <!-- Admin Header -->
            <div class="admin-header">
                <div class="admin-header-content">
                    <div>
                        <h1 class="admin-title">Painel Administrativo</h1>
                        <p class="admin-subtitle">
                            Gerencie as ferramentas do sistema
                            <span style="color: var(--muted-foreground); font-size: 0.875rem;">
                                • Logado como: <?php echo htmlspecialchars($_SESSION['admin_username'] ?? 'admin'); ?>
                            </span>
                        </p>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <a href="cache-admin.php" class="btn btn-outline">
                            <span class="icon">💾</span>
                            <span>Gerenciar Cache</span>
                        </a>
                        <button id="resetDataBtn" class="btn btn-outline">
                            <span class="icon">🔄</span>
                            <span>Restaurar Dados</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Search and Filters -->
            <div class="admin-controls">
                <div class="search-container">
                    <div class="search-box">
                        <span class="search-icon">🔍</span>
                        <input type="text" id="adminSearchInput" placeholder="Buscar ferramentas para editar..." class="search-input">
                    </div>
                </div>
                
                <div class="filters-container">
                    <div class="filter-group">
                        <label for="categoryFilter" class="filter-label">Categoria:</label>
                        <select id="categoryFilter" class="filter-select">
                            <option value="">Todas as categorias</option>
                            <option value="development">💻 Desenvolvimento</option>
                            <option value="design">🎨 Design</option>
                            <option value="productivity">⚡ Produtividade</option>
                            <option value="communication">💬 Comunicação</option>
                            <option value="system">🔧 Sistema</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label for="sortBy" class="filter-label">Ordenar por:</label>
                        <select id="sortBy" class="filter-select">
                            <option value="name">Nome (A-Z)</option>
                            <option value="name-desc">Nome (Z-A)</option>
                            <option value="category">Categoria</option>
                            <option value="popular">Populares primeiro</option>
                            <option value="recent">Mais recentes</option>
                        </select>
                    </div>
                    
                    <div class="filter-group">
                        <label class="filter-checkbox">
                            <input type="checkbox" id="popularOnly">
                            <span>Apenas populares</span>
                        </label>
                    </div>
                    
                    <button id="clearFilters" class="btn btn-outline btn-sm">
                        <span class="icon">🗑️</span>
                        <span>Limpar Filtros</span>
                    </button>
                </div>
            </div>

            <!-- Stats Cards -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">📊</div>
                    <div class="stat-value" id="totalTools">0</div>
                    <div class="stat-label">Total de Ferramentas</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⭐</div>
                    <div class="stat-value" id="popularTools">0</div>
                    <div class="stat-label">Ferramentas Populares</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">📁</div>
                    <div class="stat-value" id="totalCategories">5</div>
                    <div class="stat-label">Categorias</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🏷️</div>
                    <div class="stat-value" id="totalTags">0</div>
                    <div class="stat-label">Tags Únicas</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">📈</div>
                    <div class="stat-value" id="avgTagsPerTool">0</div>
                    <div class="stat-label">Tags por Ferramenta</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🔗</div>
                    <div class="stat-value" id="toolsWithUrls">0</div>
                    <div class="stat-label">Com URLs</div>
                </div>
            </div>

            <!-- Tools Management -->
            <div class="management-card">
                <div class="management-header">
                    <div class="management-title-section">
                        <h2 class="management-title">Ferramentas Cadastradas</h2>
                        <span class="management-count" id="toolsCount">0 ferramentas</span>
                    </div>
                    <div class="management-actions">
                        <div class="bulk-actions" id="bulkActions" style="display: none;">
                            <button id="bulkDeleteBtn" class="btn btn-outline btn-sm" style="color: var(--destructive);">
                                <span class="icon">🗑️</span>
                                <span>Excluir Selecionadas</span>
                            </button>
                            <button id="bulkPopularBtn" class="btn btn-outline btn-sm">
                                <span class="icon">⭐</span>
                                <span>Marcar como Populares</span>
                            </button>
                            <button id="bulkUnpopularBtn" class="btn btn-outline btn-sm">
                                <span class="icon">⭐</span>
                                <span>Desmarcar Populares</span>
                            </button>
                        </div>
                        <button id="newToolBtn2" class="btn btn-primary">
                            <span class="icon">➕</span>
                            <span>Nova Ferramenta</span>
                        </button>
                    </div>
                </div>
                
                <div class="tools-list-header">
                    <label class="select-all-checkbox">
                        <input type="checkbox" id="selectAllTools">
                        <span>Selecionar todas</span>
                    </label>
                    <div class="view-options">
                        <button id="listViewBtn" class="view-btn active" data-view="list">
                            <span class="icon">📋</span>
                        </button>
                        <button id="gridViewBtn" class="view-btn" data-view="grid">
                            <span class="icon">⊞</span>
                        </button>
                    </div>
                </div>
                
                <div id="toolsList" class="tools-list">
                    <!-- Tools list will be loaded here -->
                </div>
            </div>
        </div>
    </main>

    <!-- Tool Modal -->
    <div id="toolModal" class="modal">
        <div class="modal-content">
            <div class="modal-header">
                <h2 id="modalTitle" class="modal-title">Nova Ferramenta</h2>
                <button id="closeModal" class="modal-close">&times;</button>
            </div>
            <form id="toolForm" class="tool-form">
                <div class="form-group">
                    <label for="toolName" class="form-label">Nome da Ferramenta</label>
                    <input type="text" id="toolName" name="name" class="form-input" placeholder="Ex: Visual Studio Code" required>
                </div>

                <div class="form-group">
                    <label for="toolDescription" class="form-label">Descrição</label>
                    <textarea id="toolDescription" name="description" class="form-textarea" placeholder="Descreva a ferramenta e seus principais recursos..." required></textarea>
                </div>

                <div class="form-group">
                    <label for="toolCategory" class="form-label">Categoria</label>
                    <select id="toolCategory" name="category" class="form-select" required>
                        <option value="">Selecione uma categoria</option>
                        <option value="development">💻 Desenvolvimento</option>
                        <option value="design">🎨 Design</option>
                        <option value="productivity">⚡ Produtividade</option>
                        <option value="communication">💬 Comunicação</option>
                        <option value="system">🔧 Sistema</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="toolUrl" class="form-label">URL de Download</label>
                    <input type="url" id="toolUrl" name="downloadUrl" class="form-input" placeholder="https://exemplo.com/download" required>
                </div>

                <div class="form-group">
                    <label for="toolTags" class="form-label">Tags</label>
                    <div class="tag-input-container">
                        <input type="text" id="toolTags" class="form-input" placeholder="Adicionar tag...">
                        <button type="button" id="addTagBtn" class="btn btn-outline">Adicionar</button>
                    </div>
                    <div id="tagsList" class="tags-list">
                        <!-- Tags will be displayed here -->
                    </div>
                </div>

                <div class="form-group">
                    <label class="checkbox-label">
                        <input type="checkbox" id="toolPopular" name="isPopular" class="form-checkbox">
                        <span class="checkbox-text">Ferramenta Popular</span>
                        <span class="checkbox-description">Será destacada na seção de ferramentas populares</span>
                    </label>
                </div>

                <div class="form-actions">
                    <button type="button" id="cancelBtn" class="btn btn-outline">Cancelar</button>
                    <button type="submit" class="btn btn-primary">
                        <span id="submitText">Cadastrar Ferramenta</span>
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Toast Container -->
    <div id="toastContainer" class="toast-container"></div>

    <!-- Loading Spinner -->
    <div id="loading" class="loading">
        <div class="spinner"></div>
    </div>

    <script src="assets/js/init.js"></script>
    <script src="assets/js/theme-manager.js"></script>
    <script src="assets/js/app.js"></script>
    <script src="assets/js/admin.js"></script>
</body>
</html>
