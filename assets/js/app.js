// App.js - Core functionality
class ToolHubApp {
    constructor() {
        this.apiUrl = 'api/index.php';
        this.tools = [];
        this.categories = [];
        this.currentFilter = '';
        this.searchTerm = '';
        
        this.init();
    }

    async init() {
        try {
            await this.loadCategories();
            await this.loadTools();
            this.setupEventListeners();
        } catch (error) {
            console.error('Erro ao inicializar aplicação:', error);
            this.showToast('Erro ao carregar dados', 'error');
        }
    }

    async loadTools() {
        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiUrl}/tools`);
            const result = await response.json();
            
            if (result.success) {
                this.tools = result.data;
                this.renderTools();
                this.updateCategoryFilter();
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error('Erro ao carregar ferramentas:', error);
            this.showToast('Erro ao carregar ferramentas', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async loadCategories() {
        try {
            const response = await fetch(`${this.apiUrl}/categories`);
            const result = await response.json();
            
            if (result.success) {
                this.categories = result.data;
            }
        } catch (error) {
            console.error('Erro ao carregar categorias:', error);
        }
    }

    async createTool(toolData) {
        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiUrl}/tools`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(toolData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                await this.loadTools();
                return result;
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error('Erro ao criar ferramenta:', error);
            throw error;
        } finally {
            this.showLoading(false);
        }
    }

    async updateTool(id, toolData) {
        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiUrl}/tools/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(toolData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                await this.loadTools();
                return result;
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error('Erro ao atualizar ferramenta:', error);
            throw error;
        } finally {
            this.showLoading(false);
        }
    }

    async deleteTool(id) {
        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiUrl}/tools/${id}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            
            if (result.success) {
                await this.loadTools();
                return result;
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error('Erro ao deletar ferramenta:', error);
            throw error;
        } finally {
            this.showLoading(false);
        }
    }

    async resetData() {
        try {
            this.showLoading(true);
            const response = await fetch(`${this.apiUrl}/reset`, {
                method: 'POST'
            });
            
            const result = await response.json();
            
            if (result.success) {
                await this.loadTools();
                return result;
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error('Erro ao restaurar dados:', error);
            throw error;
        } finally {
            this.showLoading(false);
        }
    }

    getFilteredTools() {
        return this.tools.filter(tool => {
            const matchesSearch = !this.searchTerm || 
                tool.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                tool.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                tool.tags.some(tag => tag.toLowerCase().includes(this.searchTerm.toLowerCase()));
            
            const matchesCategory = !this.currentFilter || tool.category === this.currentFilter;
            
            return matchesSearch && matchesCategory;
        });
    }

    getPopularTools() {
        return this.tools.filter(tool => tool.isPopular);
    }

    getCategoryById(categoryId) {
        return this.categories.find(cat => cat.id === categoryId);
    }

    getToolCounts() {
        const counts = {};
        this.tools.forEach(tool => {
            counts[tool.category] = (counts[tool.category] || 0) + 1;
        });
        return counts;
    }

    setupEventListeners() {
        // Search functionality com debounce para melhor performance
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.searchTerm = e.target.value;
                    this.renderTools();
                }, 300); // Aguarda 300ms após última digitação
            });
        }

        // Admin search com debounce
        const adminSearchInput = document.getElementById('adminSearchInput');
        if (adminSearchInput) {
            let adminSearchTimeout;
            adminSearchInput.addEventListener('input', (e) => {
                clearTimeout(adminSearchTimeout);
                adminSearchTimeout = setTimeout(() => {
                    this.searchTerm = e.target.value;
                    this.renderAdminTools();
                }, 300);
            });
        }
    }

    renderTools() {
        const toolsGrid = document.getElementById('toolsGrid');
        const noResults = document.getElementById('noResults');
        const popularSection = document.getElementById('popularSection');
        
        if (!toolsGrid) return;

        const filteredTools = this.getFilteredTools();
        const popularTools = this.getPopularTools();
        
        // Show/hide popular section based on filters
        if (popularSection) {
            if (this.currentFilter || this.searchTerm) {
                popularSection.style.display = 'none';
            } else {
                popularSection.style.display = 'block';
                this.renderPopularTools();
            }
        }

        // Render main tools grid
        if (filteredTools.length === 0) {
            toolsGrid.innerHTML = '';
            if (noResults) noResults.style.display = 'block';
        } else {
            if (noResults) noResults.style.display = 'none';
            toolsGrid.innerHTML = filteredTools.map(tool => this.createToolCard(tool)).join('');
        }
    }

    renderPopularTools() {
        const popularToolsContainer = document.getElementById('popularTools');
        if (!popularToolsContainer) return;

        const popularTools = this.getPopularTools();
        popularToolsContainer.innerHTML = popularTools.map(tool => this.createToolCard(tool)).join('');
    }

    createToolCard(tool) {
        const category = this.getCategoryById(tool.category);
        const categoryIcon = category ? category.icon : '📦';
        const categoryName = category ? category.name : 'Outros';
        const categoryColor = category ? category.color : 'hsl(37, 100%, 44%)';

        return `
            <div class="tool-card">
                <div class="tool-card-header">
                    <div class="tool-card-header-top">
                        <div class="tool-card-info">
                            <div class="tool-icon" style="background-color: ${categoryColor}20;">
                                ${categoryIcon}
                            </div>
                            <div class="tool-details">
                                <h3>${this.escapeHtml(tool.name)}</h3>
                                <div class="tool-category">${categoryName}</div>
                            </div>
                        </div>
                        ${tool.isPopular ? '<div class="badge badge-popular">⭐ Popular</div>' : ''}
                    </div>
                </div>
                <div class="tool-card-content">
                    <p class="tool-description">${this.escapeHtml(tool.description)}</p>
                    <div class="tool-tags">
                        ${tool.tags.map(tag => `<div class="badge badge-outline">${this.escapeHtml(tag)}</div>`).join('')}
                    </div>
                    <div class="tool-actions">
                        <a href="${tool.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                            <span>Download</span>
                        </a>
                        <a href="${tool.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                            <span class="icon">↗</span>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    updateCategoryFilter() {
        const categoryFilter = document.querySelector('.category-filter');
        if (!categoryFilter) return;

        const counts = this.getToolCounts();
        const totalCount = this.tools.length;
        
        // Update total count
        const totalCountElement = document.getElementById('totalCount');
        if (totalCountElement) {
            totalCountElement.textContent = totalCount;
        }

        // Remove existing category buttons (except "Todas")
        const existingButtons = categoryFilter.querySelectorAll('.category-btn:not([data-category=""])');
        existingButtons.forEach(btn => btn.remove());

        // Add category buttons
        this.categories.forEach(category => {
            const count = counts[category.id] || 0;
            const button = document.createElement('button');
            button.className = 'category-btn';
            button.dataset.category = category.id;
            button.innerHTML = `
                <span class="category-icon">${category.icon}</span>
                <span class="category-text">${category.name} (${count})</span>
            `;
            
            button.addEventListener('click', () => {
                this.setActiveCategory(category.id);
            });
            
            categoryFilter.appendChild(button);
        });

        // Add event listener for "Todas" button
        const allButton = categoryFilter.querySelector('[data-category=""]');
        if (allButton) {
            allButton.addEventListener('click', () => {
                this.setActiveCategory('');
            });
        }
    }

    setActiveCategory(categoryId) {
        this.currentFilter = categoryId;
        
        // Update active button
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => {
            btn.classList.remove('category-btn-active');
            if (btn.dataset.category === categoryId) {
                btn.classList.add('category-btn-active');
            }
        });

        this.renderTools();
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        if (loading) {
            if (show) {
                loading.classList.add('active');
            } else {
                loading.classList.remove('active');
            }
        }
    }

    showToast(message, type = 'success', title = '') {
        const container = document.getElementById('toastContainer') || this.createToastContainer();
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        toast.innerHTML = `
            ${title ? `<div class="toast-title">${this.escapeHtml(title)}</div>` : ''}
            <div class="toast-description">${this.escapeHtml(message)}</div>
        `;
        
        container.appendChild(toast);
        
        // Trigger animation
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    createToastContainer() {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.toolHubApp = new ToolHubApp();
});
