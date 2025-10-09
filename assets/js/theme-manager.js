// Theme Manager - Gerenciamento de tema escuro/claro
class ThemeManager {
    constructor() {
        this.theme = this.getStoredTheme() || this.getSystemTheme();
        this.init();
    }

    init() {
        this.applyTheme();
        this.createThemeToggle();
        this.setupEventListeners();
    }

    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    getStoredTheme() {
        return localStorage.getItem('theme');
    }

    setStoredTheme(theme) {
        localStorage.setItem('theme', theme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        this.setStoredTheme(this.theme);
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        this.updateToggleIcon();
    }

    createThemeToggle() {
        // Verificar se já existe um toggle
        if (document.getElementById('theme-toggle')) {
            return;
        }

        const nav = document.querySelector('.nav');
        if (!nav) {
            console.warn('ThemeManager: Nav não encontrado');
            return;
        }

        const themeToggle = document.createElement('button');
        themeToggle.id = 'theme-toggle';
        themeToggle.className = 'theme-toggle';
        themeToggle.innerHTML = `
            <span class="theme-toggle-icon sun">☀️</span>
            <span class="theme-toggle-icon moon">🌙</span>
            <span class="theme-toggle-text">Tema</span>
        `;

        // Inserir antes do último elemento da nav
        nav.insertBefore(themeToggle, nav.lastElementChild);
        
        this.updateToggleIcon();
    }

    updateToggleIcon() {
        const sunIcon = document.querySelector('.theme-toggle-icon.sun');
        const moonIcon = document.querySelector('.theme-toggle-icon.moon');
        const text = document.querySelector('.theme-toggle-text');

        if (sunIcon && moonIcon && text) {
            if (this.theme === 'dark') {
                text.textContent = 'Claro';
            } else {
                text.textContent = 'Escuro';
            }
        }
    }

    setupEventListeners() {
        // Event listener para o toggle
        document.addEventListener('click', (e) => {
            if (e.target.closest('#theme-toggle')) {
                e.preventDefault();
                this.toggleTheme();
            }
        });

        // Escutar mudanças no sistema
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!this.getStoredTheme()) {
                this.theme = e.matches ? 'dark' : 'light';
                this.applyTheme();
                this.updateToggleIcon();
            }
        });

        // Atalho de teclado (Ctrl/Cmd + Shift + T)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }

    // Método público para mudar tema programaticamente
    setTheme(theme) {
        if (theme === 'light' || theme === 'dark') {
            this.theme = theme;
            this.applyTheme();
            this.updateToggleIcon();
        }
    }

    // Método público para obter tema atual
    getCurrentTheme() {
        return this.theme;
    }
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});

// Exportar para uso global
window.ThemeManager = ThemeManager;
