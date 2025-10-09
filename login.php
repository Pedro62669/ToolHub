<?php
// Configurações de segurança
ini_set('session.cookie_httponly', 1);
ini_set('session.cookie_secure', 0); // Altere para 1 se usar HTTPS
ini_set('session.use_strict_mode', 1);

session_start();

// Configurações de autenticação (em produção, mova para arquivo .env)
$admin_username = 'admin';
$admin_password_hash = password_hash('admin123', PASSWORD_DEFAULT);

// Verificar se já está logado
if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header('Location: admin.php');
    exit;
}

$error_message = '';

// Processar login
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';
    
    // Validação básica
    if (empty($username) || empty($password)) {
        $error_message = 'Preencha todos os campos';
    } elseif ($username === $admin_username && password_verify($password, $admin_password_hash)) {
        // Regenerar session ID por segurança
        session_regenerate_id(true);
        
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['admin_username'] = $username;
        $_SESSION['login_time'] = time();
        
        header('Location: admin.php');
        exit;
    } else {
        $error_message = 'Usuário ou senha incorretos';
        // Pequeno delay para prevenir brute force
        sleep(1);
    }
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - ToolHub Admin</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">
    <style>
        .login-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, var(--primary), var(--primary-glow));
            padding: 2rem;
        }
        
        .login-card {
            background: var(--card);
            padding: 3rem;
            border-radius: var(--radius);
            box-shadow: var(--shadow-elevated);
            width: 100%;
            max-width: 400px;
            text-align: center;
        }
        
        .login-logo {
            margin-bottom: 2rem;
        }
        
        .login-logo-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .login-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--foreground);
            margin-bottom: 0.5rem;
        }
        
        .login-subtitle {
            color: var(--muted-foreground);
            font-size: 0.875rem;
        }
        
        .login-form {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }
        
        .form-group {
            text-align: left;
        }
        
        /* Inputs e labels usam estilos globais do style.css */
        
        .error-message {
            background: var(--destructive);
            color: var(--destructive-foreground);
            padding: 0.75rem;
            border-radius: var(--radius);
            font-size: 0.875rem;
            margin-bottom: 1rem;
        }
        
        .back-link {
            margin-top: 1.5rem;
            text-align: center;
        }
        
        .back-link a {
            color: var(--muted-foreground);
            text-decoration: none;
            font-size: 0.875rem;
            transition: color 0.2s ease;
        }
        
        .back-link a:hover {
            color: var(--primary);
        }
        
        @media (max-width: 480px) {
            .login-container {
                padding: 1rem;
            }
            
            .login-card {
                padding: 2rem;
            }
        }
    </style>
</head>
<body>
    <div class="login-container">
        <div class="login-card">
            <div class="login-logo">
                <div class="login-logo-icon">🛠️</div>
                <h1 class="login-title">ToolHub Admin</h1>
                <p class="login-subtitle">Acesso ao painel administrativo</p>
            </div>
            
            <?php if ($error_message): ?>
                <div class="error-message">
                    <?php echo htmlspecialchars($error_message); ?>
                </div>
            <?php endif; ?>
            
            <form method="POST" class="login-form">
                <div class="form-group">
                    <label for="username" class="form-label">Usuário</label>
                    <input type="text" id="username" name="username" class="form-input" 
                           placeholder="Digite seu usuário" required autofocus>
                </div>
                
                <div class="form-group">
                    <label for="password" class="form-label">Senha</label>
                    <input type="password" id="password" name="password" class="form-input" 
                           placeholder="Digite sua senha" required>
                </div>
                
                <button type="submit" class="btn btn-primary btn-lg btn-block">
                    Entrar no Admin
                </button>
            </form>
            
            <div class="back-link">
                <a href="index.php" class="btn btn-outline btn-sm btn-block">← Voltar ao site</a>
            </div>
        </div>
    </div>
</body>
</html>
