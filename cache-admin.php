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

// Timeout de sessão (30 minutos)
$timeout_duration = 1800;
if (isset($_SESSION['last_activity']) && (time() - $_SESSION['last_activity']) > $timeout_duration) {
    session_unset();
    session_destroy();
    header('Location: login.php?timeout=1');
    exit;
}
$_SESSION['last_activity'] = time();

require_once 'cache/CacheManager.php';

$cache = new CacheManager();
$message = '';
$messageType = '';

// Processar ações
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    
    switch ($action) {
        case 'clear_cache':
            if ($cache->clear()) {
                $message = 'Cache limpo com sucesso!';
                $messageType = 'success';
            } else {
                $message = 'Erro ao limpar cache!';
                $messageType = 'error';
            }
            break;
            
        case 'clean_expired':
            $cleaned = $cache->cleanExpired();
            $message = "Arquivos expirados removidos: {$cleaned}";
            $messageType = 'success';
            break;
    }
}

// Obter estatísticas do cache
$stats = $cache->getStats();
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerenciamento de Cache - ToolHub Admin</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="header-content">
                <a href="admin.php" class="logo">
                    <div class="logo-icon">🛠️</div>
                    <div class="logo-text">
                        <h1>ToolHub</h1>
                        <p>Gerenciamento de Cache</p>
                    </div>
                </a>
                
                <nav class="nav">
                    <a href="admin.php" class="nav-link">
                        <span class="icon">🏠</span>
                        <span>Voltar ao Admin</span>
                    </a>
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
            <!-- Cache Header -->
            <div class="admin-header">
                <div class="admin-header-content">
                    <div>
                        <h1 class="admin-title">Gerenciamento de Cache</h1>
                        <p class="admin-subtitle">Otimize a performance do sistema</p>
                    </div>
                </div>
            </div>

            <?php if ($message): ?>
                <div class="alert alert-<?php echo $messageType; ?>" style="margin-bottom: 2rem;">
                    <?php echo htmlspecialchars($message); ?>
                </div>
            <?php endif; ?>

            <!-- Cache Stats -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">📁</div>
                    <div class="stat-value"><?php echo $stats['total_files']; ?></div>
                    <div class="stat-label">Arquivos de Cache</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">✅</div>
                    <div class="stat-value"><?php echo $stats['active_files']; ?></div>
                    <div class="stat-label">Arquivos Ativos</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⏰</div>
                    <div class="stat-value"><?php echo $stats['expired_files']; ?></div>
                    <div class="stat-label">Arquivos Expirados</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">💾</div>
                    <div class="stat-value"><?php echo number_format($stats['total_size'] / 1024, 1); ?> KB</div>
                    <div class="stat-label">Tamanho Total</div>
                </div>
            </div>

            <!-- Cache Actions -->
            <div class="management-card">
                <div class="management-header">
                    <div class="management-title-section">
                        <h2 class="management-title">Ações de Cache</h2>
                        <p class="management-subtitle">Gerencie o cache do sistema</p>
                    </div>
                </div>
                
                <div style="padding: 2rem;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                        <!-- Limpar Cache -->
                        <div style="background: var(--muted); padding: 1.5rem; border-radius: var(--radius);">
                            <h3 style="margin-bottom: 1rem; color: var(--foreground);">🗑️ Limpar Todo o Cache</h3>
                            <p style="margin-bottom: 1rem; color: var(--muted-foreground);">
                                Remove todos os arquivos de cache. Isso forçará o sistema a recarregar todos os dados.
                            </p>
                            <form method="POST" style="margin: 0;">
                                <input type="hidden" name="action" value="clear_cache">
                                <button type="submit" class="btn btn-outline" style="color: var(--destructive);">
                                    <span class="icon">🗑️</span>
                                    <span>Limpar Cache</span>
                                </button>
                            </form>
                        </div>

                        <!-- Limpar Expirados -->
                        <div style="background: var(--muted); padding: 1.5rem; border-radius: var(--radius);">
                            <h3 style="margin-bottom: 1rem; color: var(--foreground);">🧹 Limpar Expirados</h3>
                            <p style="margin-bottom: 1rem; color: var(--muted-foreground);">
                                Remove apenas os arquivos de cache que já expiraram, mantendo os ativos.
                            </p>
                            <form method="POST" style="margin: 0;">
                                <input type="hidden" name="action" value="clean_expired">
                                <button type="submit" class="btn btn-outline">
                                    <span class="icon">🧹</span>
                                    <span>Limpar Expirados</span>
                                </button>
                            </form>
                        </div>
                    </div>

                    <!-- Cache Info -->
                    <div style="margin-top: 2rem; padding: 1.5rem; background: var(--muted); border-radius: var(--radius);">
                        <h3 style="margin-bottom: 1rem; color: var(--foreground);">ℹ️ Informações sobre Cache</h3>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                            <div>
                                <strong>TTL Padrão:</strong> 1 hora (3600 segundos)
                            </div>
                            <div>
                                <strong>Localização:</strong> /cache/
                            </div>
                            <div>
                                <strong>Formato:</strong> Arquivos serializados PHP
                            </div>
                            <div>
                                <strong>Auto-limpeza:</strong> Arquivos expirados são removidos automaticamente
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <script src="assets/js/init.js"></script>
</body>
</html>
