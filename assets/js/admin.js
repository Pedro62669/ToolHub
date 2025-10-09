// Admin.js - Admin page functionality
class AdminPanel {
    constructor() {
        this.currentEditingTool = null;
        this.currentTags = [];
        this.selectedTools = new Set();
        this.currentView = 'list';
        this.filters = {
            search: '',
            category: '',
            sortBy: 'name',
            popularOnly: false
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadAdminData();
    }

    setupEventListeners() {
        // New tool buttons
        const newToolBtns = document.querySelectorAll('#newToolBtn, #newToolBtn2');
        newToolBtns.forEach(btn => {
            btn.addEventListener('click', () => this.openToolModal());
        });

        // Reset data button
        const resetBtn = document.getElementById('resetDataBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetData());
        }

        // Search and filters
        this.setupFilterEvents();

        // View options
        this.setupViewEvents();

        // Bulk actions
        this.setupBulkActionEvents();

        // Modal events
        this.setupModalEvents();

        // Form events
        this.setupFormEvents();
    }

    setupModalEvents() {
        const modal = document.getElementById('toolModal');
        const closeBtn = document.getElementById('closeModal');
        const cancelBtn = document.getElementById('cancelBtn');

        // Close modal
        [closeBtn, cancelBtn].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => this.closeModal());
            }
        });

        // Close on backdrop click
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    setupFormEvents() {
        const form = document.getElementById('toolForm');
        const addTagBtn = document.getElementById('addTagBtn');
        const tagInput = document.getElementById('toolTags');

        // Form submission
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Tag management
        if (addTagBtn) {
            addTagBtn.addEventListener('click', () => this.addTag());
        }

        if (tagInput) {
            tagInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.addTag();
                }
            });
        }
    }

    setupFilterEvents() {
        // Search input com debounce
        const searchInput = document.getElementById('adminSearchInput');
        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.filters.search = e.target.value.toLowerCase();
                    this.applyFilters();
                }, 300);
            });
        }

        // Category filter
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.filters.category = e.target.value;
                this.applyFilters();
            });
        }

        // Sort by
        const sortBy = document.getElementById('sortBy');
        if (sortBy) {
            sortBy.addEventListener('change', (e) => {
                this.filters.sortBy = e.target.value;
                this.applyFilters();
            });
        }

        // Popular only checkbox
        const popularOnly = document.getElementById('popularOnly');
        if (popularOnly) {
            popularOnly.addEventListener('change', (e) => {
                this.filters.popularOnly = e.target.checked;
                this.applyFilters();
            });
        }

        // Clear filters button
        const clearFilters = document.getElementById('clearFilters');
        if (clearFilters) {
            clearFilters.addEventListener('click', () => this.clearFilters());
        }
    }

    setupViewEvents() {
        const listViewBtn = document.getElementById('listViewBtn');
        const gridViewBtn = document.getElementById('gridViewBtn');

        if (listViewBtn) {
            listViewBtn.addEventListener('click', () => this.setView('list'));
        }

        if (gridViewBtn) {
            gridViewBtn.addEventListener('click', () => this.setView('grid'));
        }
    }

    setupBulkActionEvents() {
        // Select all checkbox
        const selectAllCheckbox = document.getElementById('selectAllTools');
        if (selectAllCheckbox) {
            selectAllCheckbox.addEventListener('change', (e) => {
                this.toggleSelectAll(e.target.checked);
            });
        }

        // Bulk action buttons
        const bulkDeleteBtn = document.getElementById('bulkDeleteBtn');
        const bulkPopularBtn = document.getElementById('bulkPopularBtn');
        const bulkUnpopularBtn = document.getElementById('bulkUnpopularBtn');

        if (bulkDeleteBtn) {
            bulkDeleteBtn.addEventListener('click', () => this.bulkDelete());
        }

        if (bulkPopularBtn) {
            bulkPopularBtn.addEventListener('click', () => this.bulkSetPopular(true));
        }

        if (bulkUnpopularBtn) {
            bulkUnpopularBtn.addEventListener('click', () => this.bulkSetPopular(false));
        }
    }

    async loadAdminData() {
        try {
            await window.toolHubApp.loadTools();
            this.renderAdminTools();
            this.updateStats();
        } catch (error) {
            console.error('Erro ao carregar dados do admin:', error);
            window.toolHubApp.showToast('Erro ao carregar dados', 'error');
        }
    }

    renderAdminTools() {
        const toolsList = document.getElementById('toolsList');
        const toolsCount = document.getElementById('toolsCount');
        if (!toolsList) return;

        const filteredTools = this.getFilteredTools();
        
        // Update count
        if (toolsCount) {
            toolsCount.textContent = `${filteredTools.length} ferramenta${filteredTools.length !== 1 ? 's' : ''}`;
        }
        
        if (filteredTools.length === 0) {
            toolsList.innerHTML = `
                <div class="no-results">
                    <div class="no-results-icon">🔍</div>
                    <p class="no-results-text">Nenhuma ferramenta encontrada</p>
                </div>
            `;
            return;
        }

        // Apply current view class
        toolsList.className = `tools-list ${this.currentView}-view`;
        
        toolsList.innerHTML = filteredTools.map(tool => this.createToolItem(tool)).join('');
        
        // Add event listeners to action buttons
        this.setupToolItemEvents();
        
        // Update bulk actions visibility
        this.updateBulkActionsVisibility();
    }

    createToolItem(tool) {
        const category = window.toolHubApp.getCategoryById(tool.category);
        const categoryIcon = category ? category.icon : '📦';
        const categoryName = category ? category.name : 'Outros';
        const categoryColor = category ? category.color : 'hsl(37, 100%, 44%)';
        const isSelected = this.selectedTools.has(tool.id);

        return `
            <div class="tool-item ${isSelected ? 'selected' : ''}" data-tool-id="${tool.id}">
                <div class="tool-item-checkbox">
                    <input type="checkbox" class="tool-checkbox" data-tool-id="${tool.id}" ${isSelected ? 'checked' : ''}>
                </div>
                <div class="tool-item-info">
                    <div class="tool-icon" style="background-color: ${categoryColor}20;">
                        ${categoryIcon}
                    </div>
                    <div class="tool-item-details">
                        <h3>
                            ${window.toolHubApp.escapeHtml(tool.name)}
                            ${tool.isPopular ? '<span class="badge badge-outline">⭐ Popular</span>' : ''}
                        </h3>
                        <p class="tool-item-description">${window.toolHubApp.escapeHtml(tool.description)}</p>
                        <div class="tool-item-meta">
                            <div class="badge badge-outline">${categoryName}</div>
                            <span class="tool-tags-count">${tool.tags.length} tags</span>
                            ${tool.downloadUrl ? '<span class="tool-has-url">🔗 Tem URL</span>' : ''}
                        </div>
                    </div>
                </div>
                <div class="tool-item-actions">
                    <button class="btn btn-outline btn-sm edit-tool-btn" data-tool-id="${tool.id}" title="Editar">
                        <span class="icon">✏️</span>
                    </button>
                    <button class="btn btn-outline btn-sm delete-tool-btn" data-tool-id="${tool.id}" style="color: var(--destructive);" title="Excluir">
                        <span class="icon">🗑️</span>
                    </button>
                </div>
            </div>
        `;
    }

    setupToolItemEvents() {
        // Tool checkboxes
        const toolCheckboxes = document.querySelectorAll('.tool-checkbox');
        toolCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const toolId = e.currentTarget.dataset.toolId;
                if (e.target.checked) {
                    this.selectedTools.add(toolId);
                } else {
                    this.selectedTools.delete(toolId);
                }
                this.updateToolItemSelection(toolId, e.target.checked);
                this.updateBulkActionsVisibility();
                this.updateSelectAllCheckbox();
            });
        });

        // Edit buttons
        const editBtns = document.querySelectorAll('.edit-tool-btn');
        editBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const toolId = e.currentTarget.dataset.toolId;
                this.editTool(toolId);
            });
        });

        // Delete buttons
        const deleteBtns = document.querySelectorAll('.delete-tool-btn');
        deleteBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const toolId = e.currentTarget.dataset.toolId;
                this.deleteTool(toolId);
            });
        });
    }

    updateStats() {
        const tools = window.toolHubApp.tools;
        const totalTools = tools.length;
        const popularTools = tools.filter(t => t.isPopular).length;
        const totalCategories = window.toolHubApp.categories.length;
        const usedCategories = new Set(tools.map(t => t.category)).size;
        
        // Calculate additional stats
        const allTags = tools.flatMap(t => t.tags);
        const uniqueTags = new Set(allTags).size;
        const avgTagsPerTool = totalTools > 0 ? (allTags.length / totalTools).toFixed(1) : 0;
        const toolsWithUrls = tools.filter(t => t.downloadUrl && t.downloadUrl.trim() !== '').length;

        // Update stat cards
        this.updateStatCard('totalTools', totalTools);
        this.updateStatCard('popularTools', popularTools);
        this.updateStatCard('totalCategories', totalCategories);
        this.updateStatCard('totalTags', uniqueTags);
        this.updateStatCard('avgTagsPerTool', avgTagsPerTool);
        this.updateStatCard('toolsWithUrls', toolsWithUrls);
    }

    updateStatCard(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    openToolModal(tool = null) {
        const modal = document.getElementById('toolModal');
        const modalTitle = document.getElementById('modalTitle');
        const submitText = document.getElementById('submitText');

        this.currentEditingTool = tool;
        this.currentTags = tool ? [...tool.tags] : [];

        // Update modal title and button text
        if (tool) {
            modalTitle.textContent = 'Editar Ferramenta';
            submitText.textContent = 'Atualizar Ferramenta';
            this.populateForm(tool);
        } else {
            modalTitle.textContent = 'Nova Ferramenta';
            submitText.textContent = 'Cadastrar Ferramenta';
            this.clearForm();
        }

        this.renderTags();
        modal.classList.add('active');
    }

    closeModal() {
        const modal = document.getElementById('toolModal');
        modal.classList.remove('active');
        this.currentEditingTool = null;
        this.currentTags = [];
        this.clearForm();
    }

    populateForm(tool) {
        document.getElementById('toolName').value = tool.name;
        document.getElementById('toolDescription').value = tool.description;
        document.getElementById('toolCategory').value = tool.category;
        document.getElementById('toolUrl').value = tool.downloadUrl;
        document.getElementById('toolPopular').checked = tool.isPopular;
        this.currentTags = [...tool.tags];
    }

    clearForm() {
        document.getElementById('toolForm').reset();
        this.currentTags = [];
        this.renderTags();
    }

    addTag() {
        const tagInput = document.getElementById('toolTags');
        const tagValue = tagInput.value.trim();

        if (tagValue && !this.currentTags.includes(tagValue)) {
            this.currentTags.push(tagValue);
            tagInput.value = '';
            this.renderTags();
        }
    }

    removeTag(tag) {
        const index = this.currentTags.indexOf(tag);
        if (index > -1) {
            this.currentTags.splice(index, 1);
            this.renderTags();
        }
    }

    renderTags() {
        const tagsList = document.getElementById('tagsList');
        if (!tagsList) return;

        tagsList.innerHTML = this.currentTags.map(tag => `
            <div class="tag">
                <span>${window.toolHubApp.escapeHtml(tag)}</span>
                <button type="button" class="tag-remove" onclick="adminPanel.removeTag('${tag}')">×</button>
            </div>
        `).join('');
    }

    async handleFormSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const toolData = {
            name: formData.get('name'),
            description: formData.get('description'),
            category: formData.get('category'),
            downloadUrl: formData.get('downloadUrl'),
            isPopular: formData.has('isPopular'),
            tags: this.currentTags
        };

        try {
            let result;
            if (this.currentEditingTool) {
                result = await window.toolHubApp.updateTool(this.currentEditingTool.id, toolData);
                window.toolHubApp.showToast('Ferramenta atualizada com sucesso', 'success', 'Sucesso');
            } else {
                result = await window.toolHubApp.createTool(toolData);
                window.toolHubApp.showToast('Ferramenta cadastrada com sucesso', 'success', 'Sucesso');
            }

            this.closeModal();
            this.loadAdminData();
        } catch (error) {
            window.toolHubApp.showToast(error.message || 'Erro ao salvar ferramenta', 'error', 'Erro');
        }
    }

    editTool(toolId) {
        const tool = window.toolHubApp.tools.find(t => t.id === toolId);
        if (tool) {
            this.openToolModal(tool);
        }
    }

    async deleteTool(toolId) {
        const tool = window.toolHubApp.tools.find(t => t.id === toolId);
        if (!tool) return;

        if (confirm(`Tem certeza que deseja remover a ferramenta "${tool.name}"?`)) {
            try {
                await window.toolHubApp.deleteTool(toolId);
                window.toolHubApp.showToast(`${tool.name} foi removida com sucesso`, 'success', 'Ferramenta Removida');
                this.loadAdminData();
            } catch (error) {
                window.toolHubApp.showToast(error.message || 'Erro ao remover ferramenta', 'error', 'Erro');
            }
        }
    }

    async resetData() {
        if (confirm('Tem certeza que deseja restaurar todos os dados para o estado inicial? Esta ação não pode ser desfeita.')) {
            try {
                await window.toolHubApp.resetData();
                window.toolHubApp.showToast('Dados restaurados com sucesso', 'success', 'Dados Restaurados');
                this.loadAdminData();
            } catch (error) {
                window.toolHubApp.showToast(error.message || 'Erro ao restaurar dados', 'error', 'Erro');
            }
        }
    }

    // Filter and search methods
    getFilteredTools() {
        let filtered = [...window.toolHubApp.tools];

        // Apply search filter
        if (this.filters.search) {
            filtered = filtered.filter(tool => 
                tool.name.toLowerCase().includes(this.filters.search) ||
                tool.description.toLowerCase().includes(this.filters.search) ||
                tool.tags.some(tag => tag.toLowerCase().includes(this.filters.search))
            );
        }

        // Apply category filter
        if (this.filters.category) {
            filtered = filtered.filter(tool => tool.category === this.filters.category);
        }

        // Apply popular filter
        if (this.filters.popularOnly) {
            filtered = filtered.filter(tool => tool.isPopular);
        }

        // Apply sorting
        filtered = this.sortTools(filtered, this.filters.sortBy);

        return filtered;
    }

    sortTools(tools, sortBy) {
        switch (sortBy) {
            case 'name':
                return tools.sort((a, b) => a.name.localeCompare(b.name));
            case 'name-desc':
                return tools.sort((a, b) => b.name.localeCompare(a.name));
            case 'category':
                return tools.sort((a, b) => a.category.localeCompare(b.category));
            case 'popular':
                return tools.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
            case 'recent':
                return tools.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
            default:
                return tools;
        }
    }

    applyFilters() {
        this.renderAdminTools();
    }

    clearFilters() {
        this.filters = {
            search: '',
            category: '',
            sortBy: 'name',
            popularOnly: false
        };

        // Reset form elements
        document.getElementById('adminSearchInput').value = '';
        document.getElementById('categoryFilter').value = '';
        document.getElementById('sortBy').value = 'name';
        document.getElementById('popularOnly').checked = false;

        this.renderAdminTools();
    }

    // View methods
    setView(view) {
        this.currentView = view;
        
        // Update view buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`${view}ViewBtn`).classList.add('active');
        
        this.renderAdminTools();
    }

    // Selection methods
    toggleSelectAll(checked) {
        const filteredTools = this.getFilteredTools();
        
        if (checked) {
            filteredTools.forEach(tool => this.selectedTools.add(tool.id));
        } else {
            filteredTools.forEach(tool => this.selectedTools.delete(tool.id));
        }
        
        this.renderAdminTools();
    }

    updateToolItemSelection(toolId, selected) {
        const toolItem = document.querySelector(`[data-tool-id="${toolId}"]`);
        if (toolItem) {
            toolItem.classList.toggle('selected', selected);
        }
    }

    updateBulkActionsVisibility() {
        const bulkActions = document.getElementById('bulkActions');
        if (bulkActions) {
            bulkActions.style.display = this.selectedTools.size > 0 ? 'flex' : 'none';
        }
    }

    updateSelectAllCheckbox() {
        const selectAllCheckbox = document.getElementById('selectAllTools');
        const filteredTools = this.getFilteredTools();
        const selectedFilteredTools = filteredTools.filter(tool => this.selectedTools.has(tool.id));
        
        if (selectAllCheckbox) {
            selectAllCheckbox.checked = selectedFilteredTools.length === filteredTools.length && filteredTools.length > 0;
            selectAllCheckbox.indeterminate = selectedFilteredTools.length > 0 && selectedFilteredTools.length < filteredTools.length;
        }
    }

    // Bulk action methods
    async bulkDelete() {
        const selectedTools = Array.from(this.selectedTools);
        if (selectedTools.length === 0) return;

        const toolNames = selectedTools.map(id => {
            const tool = window.toolHubApp.tools.find(t => t.id === id);
            return tool ? tool.name : 'Ferramenta desconhecida';
        });

        if (confirm(`Tem certeza que deseja excluir ${selectedTools.length} ferramenta(s)?\n\n${toolNames.join('\n')}`)) {
            try {
                for (const toolId of selectedTools) {
                    await window.toolHubApp.deleteTool(toolId);
                }
                
                this.selectedTools.clear();
                window.toolHubApp.showToast(`${selectedTools.length} ferramenta(s) excluída(s) com sucesso`, 'success', 'Exclusão em Lote');
                this.loadAdminData();
            } catch (error) {
                window.toolHubApp.showToast(error.message || 'Erro ao excluir ferramentas', 'error', 'Erro');
            }
        }
    }

    async bulkSetPopular(isPopular) {
        const selectedTools = Array.from(this.selectedTools);
        if (selectedTools.length === 0) return;

        try {
            for (const toolId of selectedTools) {
                const tool = window.toolHubApp.tools.find(t => t.id === toolId);
                if (tool) {
                    await window.toolHubApp.updateTool(toolId, { ...tool, isPopular });
                }
            }
            
            this.selectedTools.clear();
            const action = isPopular ? 'marcadas como populares' : 'desmarcadas como populares';
            window.toolHubApp.showToast(`${selectedTools.length} ferramenta(s) ${action}`, 'success', 'Ação em Lote');
            this.loadAdminData();
        } catch (error) {
            window.toolHubApp.showToast(error.message || 'Erro ao atualizar ferramentas', 'error', 'Erro');
        }
    }
}

// Initialize admin panel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait for main app to be initialized
    setTimeout(() => {
        window.adminPanel = new AdminPanel();
    }, 100);
});
