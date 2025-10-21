/**
 * PWA Manager - Gerencia funcionalidades do Progressive Web App
 */
class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.isInstalled = false;
        this.isOnline = navigator.onLine;
        this.updateAvailable = false;
        
        this.init();
    }
    
    init() {
        this.registerServiceWorker();
        this.setupInstallPrompt();
        this.setupOnlineOfflineHandlers();
        this.checkInstallationStatus();
        this.setupUpdateNotifications();
    }
    
    /**
     * Registra o Service Worker
     */
    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('/ToolHub/sw.js', {
                    scope: '/ToolHub/'
                });
                
                console.log('[PWA] Service Worker registrado:', registration);
                
                // Verificar atualizações
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.updateAvailable = true;
                            this.showUpdateNotification();
                        }
                    });
                });
                
            } catch (error) {
                console.error('[PWA] Erro ao registrar Service Worker:', error);
            }
        }
    }
    
    /**
     * Configura o prompt de instalação
     */
    setupInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            console.log('[PWA] Prompt de instalação disponível');
            e.preventDefault();
            this.deferredPrompt = e;
            this.showInstallButton();
        });
        
        window.addEventListener('appinstalled', () => {
            console.log('[PWA] App instalado');
            this.isInstalled = true;
            this.hideInstallButton();
            this.showToast('ToolHub instalado com sucesso!', 'success');
        });
    }
    
    /**
     * Configura handlers para online/offline
     */
    setupOnlineOfflineHandlers() {
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.showToast('Conexão restaurada', 'success');
            this.hideOfflineIndicator();
        });
        
        window.addEventListener('offline', () => {
            this.isOnline = false;
            this.showToast('Modo offline ativado', 'info');
            this.showOfflineIndicator();
        });
        
        // Verificar status inicial
        if (!this.isOnline) {
            this.showOfflineIndicator();
        }
    }
    
    /**
     * Verifica se o app está instalado
     */
    checkInstallationStatus() {
        // Verificar se está rodando como PWA
        if (window.matchMedia('(display-mode: standalone)').matches || 
            window.navigator.standalone === true) {
            this.isInstalled = true;
            this.hideInstallButton();
        }
    }
    
    /**
     * Configura notificações de atualização
     */
    setupUpdateNotifications() {
        if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: 'GET_VERSION' });
        }
    }
    
    /**
     * Mostra o pop-up de instalação
     */
    showInstallButton() {
        if (this.isInstalled) return;
        
        // Verificar se já foi mostrado recentemente
        const lastShown = localStorage.getItem('pwa-install-popup-shown');
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000; // 24 horas
        
        if (lastShown && (now - parseInt(lastShown)) < oneDay) {
            return; // Não mostrar novamente por 24 horas
        }
        
        // Verificar se o usuário já recusou permanentemente
        const permanentlyDismissed = localStorage.getItem('pwa-install-permanently-dismissed');
        if (permanentlyDismissed === 'true') {
            return;
        }
        
        // Aguardar um pouco antes de mostrar o pop-up
        setTimeout(() => {
            this.showInstallPopup();
        }, 3000); // 3 segundos após carregar a página
    }
    
    /**
     * Força a exibição do pop-up (para testes)
     */
    forceShowInstallPopup() {
        if (this.isInstalled) {
            this.showToast('ToolHub já está instalado!', 'info');
            return;
        }
        this.showInstallPopup();
    }
    
    /**
     * Mostra o pop-up de instalação personalizado
     */
    showInstallPopup() {
        if (this.isInstalled) return;
        
        const popup = this.createInstallPopup();
        document.body.appendChild(popup);
        
        // Salvar timestamp de quando foi mostrado
        localStorage.setItem('pwa-install-popup-shown', Date.now().toString());
        
        // Auto-hide após 15 segundos
        setTimeout(() => {
            if (popup.parentNode) {
                popup.remove();
            }
        }, 15000);
    }
    
    /**
     * Cria o pop-up de instalação personalizado
     */
    createInstallPopup() {
        const popup = document.createElement('div');
        popup.id = 'pwa-install-popup';
        popup.className = 'pwa-install-popup';
        popup.innerHTML = `
            <div class="pwa-popup-overlay"></div>
            <div class="pwa-popup-content">
                <div class="pwa-popup-header">
                    <div class="pwa-popup-icon">🛠️</div>
                    <div class="pwa-popup-title">Instalar ToolHub</div>
                    <button class="pwa-popup-close" id="close-popup-btn">×</button>
                </div>
                
                <div class="pwa-popup-body">
                    <div class="pwa-popup-message">
                        <h3>Gostaria de instalar o ToolHub no seu desktop?</h3>
                        <p>Instale o ToolHub para ter acesso rápido às suas ferramentas de trabalho, mesmo offline!</p>
                    </div>
                    
                    <div class="pwa-popup-benefits">
                        <div class="pwa-benefit">
                            <span class="pwa-benefit-icon">⚡</span>
                            <span class="pwa-benefit-text">Acesso mais rápido</span>
                        </div>
                        <div class="pwa-benefit">
                            <span class="pwa-benefit-icon">📱</span>
                            <span class="pwa-benefit-text">Funciona offline</span>
                        </div>
                        <div class="pwa-benefit">
                            <span class="pwa-benefit-icon">🔔</span>
                            <span class="pwa-benefit-text">Notificações</span>
                        </div>
                        <div class="pwa-benefit">
                            <span class="pwa-benefit-icon">🖥️</span>
                            <span class="pwa-benefit-text">App nativo</span>
                        </div>
                    </div>
                </div>
                
                <div class="pwa-popup-footer">
                    <button class="pwa-popup-btn pwa-popup-btn-secondary" id="not-now-btn">
                        Agora não
                    </button>
                    <button class="pwa-popup-btn pwa-popup-btn-primary" id="install-popup-btn">
                        <span class="pwa-btn-icon">📥</span>
                        Instalar Agora
                    </button>
                </div>
                <div class="pwa-popup-dismiss">
                    <button class="pwa-dismiss-link" id="dismiss-permanently-btn">
                        Não mostrar novamente
                    </button>
                </div>
            </div>
        `;
        
        // Event listeners
        popup.querySelector('#install-popup-btn').addEventListener('click', () => {
            this.installApp();
            popup.remove();
        });
        
        popup.querySelector('#not-now-btn').addEventListener('click', () => {
            popup.remove();
        });
        
        popup.querySelector('#close-popup-btn').addEventListener('click', () => {
            popup.remove();
        });
        
        // Fechar ao clicar no overlay
        popup.querySelector('.pwa-popup-overlay').addEventListener('click', () => {
            popup.remove();
        });
        
        // Recusar permanentemente
        popup.querySelector('#dismiss-permanently-btn').addEventListener('click', () => {
            localStorage.setItem('pwa-install-permanently-dismissed', 'true');
            popup.remove();
            this.showToast('Pop-up de instalação desabilitado', 'info');
        });
        
        return popup;
    }
    
    /**
     * Cria o botão de instalação (método legado)
     */
    createInstallButton() {
        const button = document.createElement('div');
        button.id = 'pwa-install-button';
        button.className = 'pwa-install-button';
        button.innerHTML = `
            <div class="pwa-install-content">
                <div class="pwa-install-icon">📱</div>
                <div class="pwa-install-text">
                    <div class="pwa-install-title">Instalar ToolHub</div>
                    <div class="pwa-install-subtitle">Acesso rápido e modo offline</div>
                </div>
                <button class="pwa-install-btn" id="install-app-btn">
                    Instalar
                </button>
                <button class="pwa-install-close" id="close-install-btn">×</button>
            </div>
        `;
        
        // Event listeners
        button.querySelector('#install-app-btn').addEventListener('click', () => {
            this.installApp();
        });
        
        button.querySelector('#close-install-btn').addEventListener('click', () => {
            button.remove();
        });
        
        return button;
    }
    
    /**
     * Esconde o botão de instalação
     */
    hideInstallButton() {
        const button = document.getElementById('pwa-install-button');
        if (button) {
            button.remove();
        }
    }
    
    /**
     * Instala o app
     */
    async installApp() {
        if (!this.deferredPrompt) return;
        
        try {
            this.deferredPrompt.prompt();
            const { outcome } = await this.deferredPrompt.userChoice;
            
            console.log('[PWA] Resultado da instalação:', outcome);
            
            if (outcome === 'accepted') {
                this.showToast('Instalando ToolHub...', 'info');
            }
            
            this.deferredPrompt = null;
            this.hideInstallButton();
            
        } catch (error) {
            console.error('[PWA] Erro na instalação:', error);
            this.showToast('Erro ao instalar o app', 'error');
        }
    }
    
    /**
     * Mostra indicador offline
     */
    showOfflineIndicator() {
        let indicator = document.getElementById('offline-indicator');
        
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.id = 'offline-indicator';
            indicator.className = 'offline-indicator';
            indicator.innerHTML = `
                <div class="offline-content">
                    <span class="offline-icon">📡</span>
                    <span class="offline-text">Modo Offline</span>
                </div>
            `;
            document.body.appendChild(indicator);
        }
        
        indicator.style.display = 'block';
    }
    
    /**
     * Esconde indicador offline
     */
    hideOfflineIndicator() {
        const indicator = document.getElementById('offline-indicator');
        if (indicator) {
            indicator.style.display = 'none';
        }
    }
    
    /**
     * Mostra notificação de atualização
     */
    showUpdateNotification() {
        const notification = document.createElement('div');
        notification.id = 'update-notification';
        notification.className = 'update-notification';
        notification.innerHTML = `
            <div class="update-content">
                <div class="update-icon">🔄</div>
                <div class="update-text">
                    <div class="update-title">Atualização Disponível</div>
                    <div class="update-subtitle">Nova versão do ToolHub</div>
                </div>
                <button class="update-btn" id="update-app-btn">Atualizar</button>
                <button class="update-close" id="close-update-btn">×</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Event listeners
        notification.querySelector('#update-app-btn').addEventListener('click', () => {
            this.updateApp();
        });
        
        notification.querySelector('#close-update-btn').addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto-hide após 15 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 15000);
    }
    
    /**
     * Atualiza o app
     */
    updateApp() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.getRegistration().then((registration) => {
                if (registration && registration.waiting) {
                    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
                    window.location.reload();
                }
            });
        }
    }
    
    /**
     * Mostra toast notification
     */
    showToast(message, type = 'info') {
        if (window.toolHubApp && window.toolHubApp.showToast) {
            window.toolHubApp.showToast(message, type);
        } else {
            console.log(`[PWA] ${type.toUpperCase()}: ${message}`);
        }
    }
    
    /**
     * Solicita permissão para notificações
     */
    async requestNotificationPermission() {
        if ('Notification' in window) {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }
        return false;
    }
    
    /**
     * Envia notificação
     */
    sendNotification(title, options = {}) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(title, {
                icon: '/ToolHub/assets/images/icon-192x192.png',
                badge: '/ToolHub/assets/images/badge-72x72.png',
                ...options
            });
            
            notification.onclick = () => {
                window.focus();
                notification.close();
            };
            
            return notification;
        }
    }
    
    /**
     * Verifica recursos PWA disponíveis
     */
    getPWACapabilities() {
        return {
            serviceWorker: 'serviceWorker' in navigator,
            pushNotifications: 'PushManager' in window,
            backgroundSync: 'serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype,
            installPrompt: 'BeforeInstallPromptEvent' in window,
            standalone: window.matchMedia('(display-mode: standalone)').matches,
            online: navigator.onLine
        };
    }
}

// Inicializar PWA Manager quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    window.pwaManager = new PWAManager();
    
    // Expor métodos globais para debug
    window.PWA = {
        install: () => window.pwaManager.installApp(),
        update: () => window.pwaManager.updateApp(),
        capabilities: () => window.pwaManager.getPWACapabilities(),
        requestNotifications: () => window.pwaManager.requestNotificationPermission(),
        showInstallPopup: () => window.pwaManager.forceShowInstallPopup(),
        resetDismissal: () => {
            localStorage.removeItem('pwa-install-permanently-dismissed');
            localStorage.removeItem('pwa-install-popup-shown');
            console.log('Pop-up de instalação reabilitado');
        }
    };
});
