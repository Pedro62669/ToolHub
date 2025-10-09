// Initialization script - ensures directories and files exist
document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Test if API is accessible
        const response = await fetch('api/index.php/tools');
        if (!response.ok) {
            console.warn('API não está acessível. Verifique a configuração do servidor.');
        }
    } catch (error) {
        console.error('Erro ao verificar API:', error);
        
        // Show fallback message
        const container = document.querySelector('.container');
        if (container) {
            const alertDiv = document.createElement('div');
            alertDiv.className = 'alert alert-warning';
            alertDiv.innerHTML = `
                <div style="background: var(--accent); color: var(--accent-foreground); padding: 1rem; border-radius: var(--radius); margin-bottom: 2rem;">
                    <strong>⚠️ Atenção:</strong> A API não está funcionando corretamente. 
                    Verifique se o servidor web suporta mod_rewrite e se os arquivos estão nas pastas corretas.
                </div>
            `;
            container.insertBefore(alertDiv, container.firstChild);
        }
    }
});
