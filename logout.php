<?php
session_start();

// Destruir a sessão
session_destroy();

// Redirecionar para o login
header('Location: login.php');
exit;
?>
