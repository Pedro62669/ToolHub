// WebTools.js - Web Tools functionality
class WebToolsManager {
    constructor() {
        this.currentTool = null;
        this.init();
    }

    init() {
        this.setupTabSwitching();
        this.setupWebToolsNavigation();
    }

    setupTabSwitching() {
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabType = e.currentTarget.dataset.tab;
                this.switchTab(tabType);
            });
        });
    }

    switchTab(tabType) {
        // Update active tab
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.classList.remove('nav-tab-active');
            if (tab.dataset.tab === tabType) {
                tab.classList.add('nav-tab-active');
            }
        });

        // Update tab content
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => {
            content.classList.remove('tab-content-active');
        });

        const activeContent = document.getElementById(`${tabType}Tab`);
        if (activeContent) {
            activeContent.classList.add('tab-content-active');
        }

        // Update search placeholder
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            if (tabType === 'downloads') {
                searchInput.placeholder = 'Buscar ferramentas...';
            } else {
                searchInput.placeholder = 'Buscar web tools...';
            }
        }
    }

    setupWebToolsNavigation() {
        // Web tool category clicks
        const categories = document.querySelectorAll('.webtools-category');
        categories.forEach(category => {
            category.addEventListener('click', (e) => {
                const toolType = e.currentTarget.dataset.webtool;
                this.openWebTool(toolType);
            });
        });

        // Back button
        const backBtn = document.getElementById('backToCategories');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.closeWebTool();
            });
        }
    }

    openWebTool(toolType) {
        const categoriesDiv = document.querySelector('.webtools-categories');
        const interfaceDiv = document.getElementById('webtoolInterface');
        const titleElement = document.getElementById('webtoolTitle');
        const contentElement = document.getElementById('webtoolContent');

        if (categoriesDiv) categoriesDiv.style.display = 'none';
        if (interfaceDiv) interfaceDiv.style.display = 'block';

        this.currentTool = toolType;

        // Set title and load content based on tool type
        switch (toolType) {
            case 'text-tools':
                titleElement.textContent = 'Ferramentas de Texto';
                this.loadTextTools(contentElement);
                break;
            case 'image-tools':
                titleElement.textContent = 'Ferramentas de Imagem';
                this.loadImageTools(contentElement);
                break;
            case 'code-tools':
                titleElement.textContent = 'Ferramentas de Código';
                this.loadCodeTools(contentElement);
                break;
            case 'pdf-tools':
                titleElement.textContent = 'Ferramentas PDF';
                this.loadPdfTools(contentElement);
                break;
            case 'utility-tools':
                titleElement.textContent = 'Utilitários';
                this.loadUtilityTools(contentElement);
                break;
            case 'youtube-tools':
                titleElement.textContent = 'YouTube Downloader';
                this.loadYouTubeDownloader(contentElement);
                break;
        }
    }

    closeWebTool() {
        const categoriesDiv = document.querySelector('.webtools-categories');
        const interfaceDiv = document.getElementById('webtoolInterface');

        if (categoriesDiv) categoriesDiv.style.display = 'grid';
        if (interfaceDiv) interfaceDiv.style.display = 'none';

        this.currentTool = null;
    }

    loadTextTools(container) {
        container.innerHTML = `
            <div class="webtool-input-group">
                <label for="textInput">Digite ou cole seu texto:</label>
                <textarea id="textInput" class="webtool-textarea" placeholder="Digite seu texto aqui..."></textarea>
            </div>

            <div class="webtool-results">
                <div class="webtool-results-title">Estatísticas do Texto</div>
                <div class="webtool-stats">
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="charCount">0</div>
                        <div class="webtool-stat-label">Caracteres</div>
                    </div>
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="charCountNoSpaces">0</div>
                        <div class="webtool-stat-label">Sem Espaços</div>
                    </div>
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="wordCount">0</div>
                        <div class="webtool-stat-label">Palavras</div>
                    </div>
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="lineCount">0</div>
                        <div class="webtool-stat-label">Linhas</div>
                    </div>
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="paragraphCount">0</div>
                        <div class="webtool-stat-label">Parágrafos</div>
                    </div>
                </div>
            </div>

            <div style="display: flex; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap;">
                <button id="uppercaseBtn" class="btn btn-outline">MAIÚSCULAS</button>
                <button id="lowercaseBtn" class="btn btn-outline">minúsculas</button>
                <button id="capitalizeBtn" class="btn btn-outline">Primeira Maiúscula</button>
                <button id="removeSpacesBtn" class="btn btn-outline">Remover Espaços</button>
                <button id="clearTextBtn" class="btn btn-outline">Limpar</button>
            </div>
        `;

        this.setupTextToolsEvents();
    }

    setupTextToolsEvents() {
        const textInput = document.getElementById('textInput');
        const charCount = document.getElementById('charCount');
        const charCountNoSpaces = document.getElementById('charCountNoSpaces');
        const wordCount = document.getElementById('wordCount');
        const lineCount = document.getElementById('lineCount');
        const paragraphCount = document.getElementById('paragraphCount');

        const updateStats = () => {
            const text = textInput.value;
            charCount.textContent = text.length;
            charCountNoSpaces.textContent = text.replace(/\s/g, '').length;
            wordCount.textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
            lineCount.textContent = text.split('\n').length;
            paragraphCount.textContent = text.trim() ? text.split(/\n\s*\n/).length : 0;
        };

        textInput.addEventListener('input', updateStats);

        // Text transformation buttons
        document.getElementById('uppercaseBtn').addEventListener('click', (e) => {
            e.preventDefault();
            textInput.value = textInput.value.toUpperCase();
            updateStats();
        });
        
        document.getElementById('lowercaseBtn').addEventListener('click', (e) => {
            e.preventDefault();
            textInput.value = textInput.value.toLowerCase();
            updateStats();
        });
        
        document.getElementById('capitalizeBtn').addEventListener('click', (e) => {
            e.preventDefault();
            textInput.value = textInput.value.replace(/\b\w/g, l => l.toUpperCase());
            updateStats();
        });
        
        document.getElementById('removeSpacesBtn').addEventListener('click', (e) => {
            e.preventDefault();
            textInput.value = textInput.value.replace(/\s+/g, ' ').trim();
            updateStats();
        });
        
        document.getElementById('clearTextBtn').addEventListener('click', (e) => {
            e.preventDefault();
            textInput.value = '';
            updateStats();
        });

        // Initial stats update
        updateStats();
    }

    loadImageTools(container) {
        container.innerHTML = `
            <div class="webtool-input-group">
                <label for="imageInput">Selecione uma imagem:</label>
                <input type="file" id="imageInput" accept="image/*" class="form-input">
            </div>

            <div id="imagePreview" style="display: none; margin: 1rem 0;">
                <img id="previewImg" style="max-width: 100%; max-height: 300px; border-radius: var(--radius);">
                <div class="webtool-stats" style="margin-top: 1rem;">
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="imageWidth">-</div>
                        <div class="webtool-stat-label">Largura</div>
                    </div>
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="imageHeight">-</div>
                        <div class="webtool-stat-label">Altura</div>
                    </div>
                    <div class="webtool-stat">
                        <div class="webtool-stat-value" id="imageSize">-</div>
                        <div class="webtool-stat-label">Tamanho</div>
                    </div>
                </div>
            </div>

                <!-- Conversor de Formato -->
                <div id="imageConverter" style="margin-top: 1.5rem; display: none;">
                    <h3 style="margin-bottom: 1rem; color: var(--foreground);">Converter Formato da Imagem</h3>
                    
                    <div style="display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
                        <!-- Configurações de Conversão -->
                        <div class="webtool-card" style="padding: 1.5rem; text-align: left;">
                            <h4 style="margin-bottom: 1rem;">Configurações</h4>
                            
                            <div style="margin-bottom: 1rem;">
                                <label for="outputFormat" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Formato de Saída:</label>
                                <select id="outputFormat" class="form-select" style="width: 100%;">
                                    <option value="jpeg">JPEG (.jpg)</option>
                                    <option value="png">PNG (.png)</option>
                                    <option value="webp">WebP (.webp)</option>
                                    <option value="bmp">BMP (.bmp)</option>
                                </select>
                            </div>

                            <div id="qualitySection" style="margin-bottom: 1rem;">
                                <label for="imageQuality" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">
                                    Qualidade: <span id="qualityValue">85</span>%
                                </label>
                                <input type="range" id="imageQuality" min="10" max="100" value="85" style="width: 100%;">
                                <small style="color: var(--muted-foreground); font-size: 0.75rem;">
                                    Menor qualidade = arquivo menor
                                </small>
                            </div>

                            <div style="margin-bottom: 1.5rem;">
                                <label for="outputFileName" style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Nome do Arquivo:</label>
                                <input type="text" id="outputFileName" class="form-input" placeholder="imagem_convertida" style="width: 100%;">
                                <small style="color: var(--muted-foreground); font-size: 0.75rem;">
                                    Sem extensão (será adicionada automaticamente)
                                </small>
                            </div>

                            <button id="convertImageBtn" class="btn btn-primary" style="width: 100%;" disabled>
                                Converter Imagem
                            </button>
                        </div>

                        <!-- Preview e Informações -->
                        <div class="webtool-card" style="padding: 1.5rem; text-align: center;">
                            <h4 style="margin-bottom: 1rem; text-align: left;">Preview</h4>
                            
                            <div id="conversionPreview" style="margin-bottom: 1rem;">
                                <img id="originalPreview" style="max-width: 100%; max-height: 200px; border-radius: var(--radius); border: 2px solid var(--border);">
                            </div>

                            <div class="webtool-stats">
                                <div class="webtool-stat">
                                    <div class="webtool-stat-value" id="originalFormat">-</div>
                                    <div class="webtool-stat-label">Formato Original</div>
                                </div>
                                <div class="webtool-stat">
                                    <div class="webtool-stat-value" id="originalSizeDisplay">-</div>
                                    <div class="webtool-stat-label">Tamanho Original</div>
                                </div>
                            </div>

                            <div id="conversionResult" style="display: none; margin-top: 1rem; padding: 1rem; background: var(--muted); border-radius: var(--radius);">
                                <div style="margin-bottom: 1rem;">
                                    <strong>✅ Conversão Concluída!</strong>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                                    <span>Novo formato:</span>
                                    <span id="newFormat" style="font-weight: 500;"></span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                                    <span>Novo tamanho:</span>
                                    <span id="newSize" style="font-weight: 500;"></span>
                                </div>
                                <button id="downloadConverted" class="btn btn-primary" style="width: 100%;">
                                    <span class="icon">⬇️</span>
                                    <span>Baixar Imagem Convertida</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <button id="backToImageTools" class="btn btn-outline" style="margin-top: 1.5rem;">
                        <span class="icon">←</span>
                        <span>Voltar às Ferramentas</span>
                    </button>
                </div>

                <!-- Redimensionador de Imagem -->
                <div id="imageResizer" style="margin-top: 1.5rem; display: none;">
                    <h3 style="margin-bottom: 1rem; color: var(--foreground);">Redimensionar Imagem</h3>
                    
                    <div style="display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
                        <!-- Configurações de Redimensionamento -->
                        <div class="webtool-card" style="padding: 1.5rem; text-align: left;">
                            <h4 style="margin-bottom: 1rem;">Configurações</h4>
                            
                            <div style="margin-bottom: 1rem;">
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Método:</label>
                                <select id="resizeMethod" class="form-select">
                                    <option value="percentage">Por Porcentagem</option>
                                    <option value="pixels">Por Pixels</option>
                                    <option value="preset">Tamanhos Predefinidos</option>
                                </select>
                            </div>

                            <div id="percentageControls" style="margin-bottom: 1rem;">
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">
                                    Escala: <span id="scaleValue">100</span>%
                                </label>
                                <input type="range" id="scaleRange" min="10" max="300" value="100" style="width: 100%;">
                            </div>

                            <div id="pixelControls" style="margin-bottom: 1rem; display: none;">
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                                    <div>
                                        <label style="display: block; margin-bottom: 0.5rem;">Largura (px):</label>
                                        <input type="number" id="newWidth" class="form-input" min="1">
                                    </div>
                                    <div>
                                        <label style="display: block; margin-bottom: 0.5rem;">Altura (px):</label>
                                        <input type="number" id="newHeight" class="form-input" min="1">
                                    </div>
                                </div>
                                <label style="display: flex; align-items: center; gap: 0.5rem;">
                                    <input type="checkbox" id="maintainAspect" checked> Manter proporção
                                </label>
                            </div>

                            <div id="presetControls" style="margin-bottom: 1rem; display: none;">
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Tamanho:</label>
                                <select id="presetSize" class="form-select">
                                    <option value="thumbnail">Thumbnail (150x150)</option>
                                    <option value="small">Pequeno (320x240)</option>
                                    <option value="medium">Médio (640x480)</option>
                                    <option value="large">Grande (1024x768)</option>
                                    <option value="hd">HD (1280x720)</option>
                                    <option value="fullhd">Full HD (1920x1080)</option>
                                </select>
                            </div>

                            <button id="resizeImageBtn" class="btn btn-primary" style="width: 100%;" disabled>
                                Redimensionar Imagem
                            </button>
                        </div>

                        <!-- Preview -->
                        <div class="webtool-card" style="padding: 1.5rem; text-align: center;">
                            <h4 style="margin-bottom: 1rem; text-align: left;">Preview</h4>
                            <div style="margin-bottom: 1rem;">
                                <img id="resizePreview" style="max-width: 100%; max-height: 200px; border-radius: var(--radius); border: 2px solid var(--border);">
                            </div>
                            <div class="webtool-stats">
                                <div class="webtool-stat">
                                    <div class="webtool-stat-value" id="currentDimensions">-</div>
                                    <div class="webtool-stat-label">Atual</div>
                                </div>
                                <div class="webtool-stat">
                                    <div class="webtool-stat-value" id="newDimensions">-</div>
                                    <div class="webtool-stat-label">Novo</div>
                                </div>
                            </div>
                            <div id="resizeResult" style="display: none; margin-top: 1rem;">
                                <button id="downloadResized" class="btn btn-primary" style="width: 100%;">
                                    <span class="icon">⬇️</span>
                                    <span>Baixar Imagem Redimensionada</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <button id="backToImageTools2" class="btn btn-outline" style="margin-top: 1.5rem;">
                        <span class="icon">←</span>
                        <span>Voltar às Ferramentas</span>
                    </button>
                </div>

                <!-- Compressor de Imagem -->
                <div id="imageCompressor" style="margin-top: 1.5rem; display: none;">
                    <h3 style="margin-bottom: 1rem; color: var(--foreground);">Compressar Imagem</h3>
                    
                    <div style="display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
                        <!-- Configurações de Compressão -->
                        <div class="webtool-card" style="padding: 1.5rem; text-align: left;">
                            <h4 style="margin-bottom: 1rem;">Configurações</h4>
                            
                            <div style="margin-bottom: 1rem;">
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">
                                    Qualidade: <span id="compressQualityValue">70</span>%
                                </label>
                                <input type="range" id="compressQuality" min="10" max="95" value="70" style="width: 100%;">
                                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--muted-foreground); margin-top: 0.5rem;">
                                    <span>Menor arquivo</span>
                                    <span>Melhor qualidade</span>
                                </div>
                            </div>

                            <div style="margin-bottom: 1rem;">
                                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Formato de saída:</label>
                                <select id="compressFormat" class="form-select">
                                    <option value="jpeg">JPEG (melhor compressão)</option>
                                    <option value="webp">WebP (moderno, ótima compressão)</option>
                                </select>
                            </div>

                            <div style="margin-bottom: 1.5rem;">
                                <label style="display: flex; align-items: center; gap: 0.5rem;">
                                    <input type="checkbox" id="autoResize"> Reduzir dimensões se necessário
                                </label>
                                <small style="color: var(--muted-foreground); font-size: 0.75rem;">
                                    Reduz automaticamente imagens muito grandes
                                </small>
                            </div>

                            <button id="compressImageBtn" class="btn btn-primary" style="width: 100%;" disabled>
                                Compressar Imagem
                            </button>
                        </div>

                        <!-- Comparação -->
                        <div class="webtool-card" style="padding: 1.5rem; text-align: center;">
                            <h4 style="margin-bottom: 1rem; text-align: left;">Comparação</h4>
                            <div style="margin-bottom: 1rem;">
                                <img id="compressPreview" style="max-width: 100%; max-height: 200px; border-radius: var(--radius); border: 2px solid var(--border);">
                            </div>
                            <div class="webtool-stats">
                                <div class="webtool-stat">
                                    <div class="webtool-stat-value" id="originalFileSize">-</div>
                                    <div class="webtool-stat-label">Original</div>
                                </div>
                                <div class="webtool-stat">
                                    <div class="webtool-stat-value" id="compressedFileSize">-</div>
                                    <div class="webtool-stat-label">Comprimido</div>
                                </div>
                                <div class="webtool-stat">
                                    <div class="webtool-stat-value" id="compressionRatio">-</div>
                                    <div class="webtool-stat-label">Economia</div>
                                </div>
                            </div>
                            <div id="compressResult" style="display: none; margin-top: 1rem;">
                                <button id="downloadCompressed" class="btn btn-primary" style="width: 100%;">
                                    <span class="icon">⬇️</span>
                                    <span>Baixar Imagem Comprimida</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <button id="backToImageTools3" class="btn btn-outline" style="margin-top: 1.5rem;">
                        <span class="icon">←</span>
                        <span>Voltar às Ferramentas</span>
                    </button>
                </div>

                <div id="imageToolsMenu" style="margin-top: 1.5rem;">
                    <h3 style="margin-bottom: 1rem; color: var(--foreground);">Ferramentas Disponíveis:</h3>
                    <div style="display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
                        <div class="webtool-card image-tool-option" data-tool="resize" style="padding: 1rem; cursor: pointer;">
                            <div class="webtool-icon" style="font-size: 2rem; margin-bottom: 0.5rem;">📏</div>
                            <h4 style="margin-bottom: 0.5rem;">Redimensionar</h4>
                            <p style="font-size: 0.75rem; color: var(--muted-foreground);">Alterar dimensões da imagem</p>
                        </div>
                        <div class="webtool-card image-tool-option" data-tool="convert" style="padding: 1rem; cursor: pointer;">
                            <div class="webtool-icon" style="font-size: 2rem; margin-bottom: 0.5rem;">🔄</div>
                            <h4 style="margin-bottom: 0.5rem;">Converter</h4>
                            <p style="font-size: 0.75rem; color: var(--muted-foreground);">Mudar formato da imagem</p>
                        </div>
                        <div class="webtool-card image-tool-option" data-tool="compress" style="padding: 1rem; cursor: pointer;">
                            <div class="webtool-icon" style="font-size: 2rem; margin-bottom: 0.5rem;">⚡</div>
                            <h4 style="margin-bottom: 0.5rem;">Compressar</h4>
                            <p style="font-size: 0.75rem; color: var(--muted-foreground);">Reduzir tamanho do arquivo</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.setupImageToolsEvents();
    }

    setupImageToolsEvents() {
        const imageInput = document.getElementById('imageInput');
        const imagePreview = document.getElementById('imagePreview');
        const previewImg = document.getElementById('previewImg');

        imageInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.currentImageFile = file;
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewImg.src = e.target.result;
                    imagePreview.style.display = 'block';

                    // Update image stats
                    previewImg.onload = () => {
                        document.getElementById('imageWidth').textContent = previewImg.naturalWidth + 'px';
                        document.getElementById('imageHeight').textContent = previewImg.naturalHeight + 'px';
                        document.getElementById('imageSize').textContent = this.formatFileSize(file.size);
                    };
                };
                reader.readAsDataURL(file);
            }
        });

        // Image tool options
        const imageToolOptions = document.querySelectorAll('.image-tool-option');
        imageToolOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                const tool = e.currentTarget.dataset.tool;
                this.openImageTool(tool);
            });
        });

        // Back to image tools buttons
        const backButtons = ['backToImageTools', 'backToImageTools2', 'backToImageTools3'];
        backButtons.forEach(buttonId => {
            const button = document.getElementById(buttonId);
            if (button) {
                button.addEventListener('click', () => {
                    this.closeImageTool();
                });
            }
        });

        this.setupImageConverterEvents();
    }

    openImageTool(toolType) {
        const imageToolsMenu = document.getElementById('imageToolsMenu');
        
        if (!this.currentImageFile) {
            window.toolHubApp.showToast('Selecione uma imagem primeiro', 'error');
            return;
        }

        switch (toolType) {
            case 'convert':
                const imageConverter = document.getElementById('imageConverter');
                imageToolsMenu.style.display = 'none';
                imageConverter.style.display = 'block';
                this.setupConverterWithImage(this.currentImageFile);
                break;
                
            case 'resize':
                this.showImageResizer();
                break;
                
            case 'compress':
                this.showImageCompressor();
                break;
        }
    }

    closeImageTool() {
        const imageToolsMenu = document.getElementById('imageToolsMenu');
        const imageConverter = document.getElementById('imageConverter');
        const imageResizer = document.getElementById('imageResizer');
        const imageCompressor = document.getElementById('imageCompressor');
        
        imageToolsMenu.style.display = 'block';
        imageConverter.style.display = 'none';
        imageResizer.style.display = 'none';
        imageCompressor.style.display = 'none';
        
        // Reset tools
        this.resetConverter();
        this.resetResizer();
        this.resetCompressor();
    }

    showImageResizer() {
        const imageToolsMenu = document.getElementById('imageToolsMenu');
        const imageResizer = document.getElementById('imageResizer');
        
        imageToolsMenu.style.display = 'none';
        imageResizer.style.display = 'block';
        
        this.setupResizerWithImage(this.currentImageFile);
    }

    showImageCompressor() {
        const imageToolsMenu = document.getElementById('imageToolsMenu');
        const imageCompressor = document.getElementById('imageCompressor');
        
        imageToolsMenu.style.display = 'none';
        imageCompressor.style.display = 'block';
        
        this.setupCompressorWithImage(this.currentImageFile);
    }

    setupConverterWithImage(file) {
        const originalPreview = document.getElementById('originalPreview');
        const originalFormat = document.getElementById('originalFormat');
        const originalSizeDisplay = document.getElementById('originalSizeDisplay');
        const outputFileName = document.getElementById('outputFileName');
        const convertImageBtn = document.getElementById('convertImageBtn');

        // Show image preview
        const reader = new FileReader();
        reader.onload = (e) => {
            originalPreview.src = e.target.result;
        };
        reader.readAsDataURL(file);

        // Set original format and size
        const fileExtension = file.name.split('.').pop().toUpperCase();
        originalFormat.textContent = fileExtension;
        originalSizeDisplay.textContent = this.formatFileSize(file.size);

        // Set default output filename
        const baseName = file.name.replace(/\.[^/.]+$/, "");
        outputFileName.value = baseName + '_convertido';

        // Enable convert button
        convertImageBtn.disabled = false;
    }

    setupImageConverterEvents() {
        const outputFormat = document.getElementById('outputFormat');
        const imageQuality = document.getElementById('imageQuality');
        const qualityValue = document.getElementById('qualityValue');
        const qualitySection = document.getElementById('qualitySection');
        const convertImageBtn = document.getElementById('convertImageBtn');

        // Quality slider
        if (imageQuality) {
            imageQuality.addEventListener('input', (e) => {
                qualityValue.textContent = e.target.value;
            });
        }

        // Format change - show/hide quality for JPEG/WebP
        if (outputFormat) {
            outputFormat.addEventListener('change', (e) => {
                const format = e.target.value;
                if (format === 'jpeg' || format === 'webp') {
                    qualitySection.style.display = 'block';
                } else {
                    qualitySection.style.display = 'none';
                }
            });
        }

        // Convert button
        if (convertImageBtn) {
            convertImageBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.convertImage();
            });
        }

        // Download converted image
        const downloadConverted = document.getElementById('downloadConverted');
        if (downloadConverted) {
            downloadConverted.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (this.convertedImageBlob) {
                    this.downloadConvertedImage();
                }
            });
        }
    }

    async convertImage() {
        if (!this.currentImageFile) {
            window.toolHubApp.showToast('Nenhuma imagem selecionada', 'error');
            return;
        }

        const outputFormat = document.getElementById('outputFormat').value;
        const imageQuality = document.getElementById('imageQuality').value / 100;
        const outputFileName = document.getElementById('outputFileName').value || 'imagem_convertida';

        try {
            // Show loading
            const convertImageBtn = document.getElementById('convertImageBtn');
            const originalText = convertImageBtn.textContent;
            convertImageBtn.textContent = 'Convertendo...';
            convertImageBtn.disabled = true;

            // Create canvas to convert image
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();

            img.onload = () => {
                // Set canvas size
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;

                // Draw image on canvas
                ctx.drawImage(img, 0, 0);

                // Convert to new format
                let mimeType;
                let fileExtension;

                switch (outputFormat) {
                    case 'jpeg':
                        mimeType = 'image/jpeg';
                        fileExtension = '.jpg';
                        break;
                    case 'png':
                        mimeType = 'image/png';
                        fileExtension = '.png';
                        break;
                    case 'webp':
                        mimeType = 'image/webp';
                        fileExtension = '.webp';
                        break;
                    case 'bmp':
                        mimeType = 'image/bmp';
                        fileExtension = '.bmp';
                        break;
                    default:
                        mimeType = 'image/jpeg';
                        fileExtension = '.jpg';
                }

                // Create blob with quality (for JPEG/WebP)
                const quality = (outputFormat === 'jpeg' || outputFormat === 'webp') ? imageQuality : undefined;
                
                canvas.toBlob((blob) => {
                    if (blob) {
                        this.convertedImageBlob = blob;
                        this.convertedFileName = outputFileName + fileExtension;
                        
                        // Show result
                        this.showConversionResult(outputFormat.toUpperCase(), blob.size);
                        
                        window.toolHubApp.showToast('Imagem convertida com sucesso!', 'success');
                    } else {
                        throw new Error('Falha na conversão');
                    }

                    // Restore button
                    convertImageBtn.textContent = originalText;
                    convertImageBtn.disabled = false;
                }, mimeType, quality);
            };

            img.onerror = () => {
                throw new Error('Erro ao carregar imagem');
            };

            // Load image
            const reader = new FileReader();
            reader.onload = (e) => {
                img.src = e.target.result;
            };
            reader.readAsDataURL(this.currentImageFile);

        } catch (error) {
            window.toolHubApp.showToast('Erro na conversão: ' + error.message, 'error');
            
            // Restore button
            const convertImageBtn = document.getElementById('convertImageBtn');
            convertImageBtn.textContent = 'Converter Imagem';
            convertImageBtn.disabled = false;
        }
    }

    showConversionResult(newFormat, newSize) {
        const conversionResult = document.getElementById('conversionResult');
        const newFormatSpan = document.getElementById('newFormat');
        const newSizeSpan = document.getElementById('newSize');

        newFormatSpan.textContent = newFormat;
        newSizeSpan.textContent = this.formatFileSize(newSize);
        
        conversionResult.style.display = 'block';
    }

    downloadConvertedImage() {
        if (this.convertedImageBlob && this.convertedFileName) {
            const url = URL.createObjectURL(this.convertedImageBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = this.convertedFileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            window.toolHubApp.showToast('Download iniciado!', 'success');
        }
    }

    resetConverter() {
        const conversionResult = document.getElementById('conversionResult');
        const convertImageBtn = document.getElementById('convertImageBtn');
        const outputFileName = document.getElementById('outputFileName');
        const imageQuality = document.getElementById('imageQuality');
        const qualityValue = document.getElementById('qualityValue');

        conversionResult.style.display = 'none';
        convertImageBtn.disabled = true;
        convertImageBtn.textContent = 'Converter Imagem';
        outputFileName.value = '';
        imageQuality.value = 85;
        qualityValue.textContent = '85';

        this.convertedImageBlob = null;
        this.convertedFileName = null;
    }

    // ===== RESIZER METHODS =====
    
    setupResizerWithImage(file) {
        const resizePreview = document.getElementById('resizePreview');
        const currentDimensions = document.getElementById('currentDimensions');
        const resizeImageBtn = document.getElementById('resizeImageBtn');

        // Show image preview
        const reader = new FileReader();
        reader.onload = (e) => {
            resizePreview.src = e.target.result;
            resizePreview.onload = () => {
                this.originalWidth = resizePreview.naturalWidth;
                this.originalHeight = resizePreview.naturalHeight;
                currentDimensions.textContent = `${this.originalWidth}x${this.originalHeight}`;
                
                // Set initial values
                document.getElementById('newWidth').value = this.originalWidth;
                document.getElementById('newHeight').value = this.originalHeight;
                this.updateNewDimensions();
            };
        };
        reader.readAsDataURL(file);

        resizeImageBtn.disabled = false;
        this.setupResizerEvents();
    }

    setupResizerEvents() {
        const resizeMethod = document.getElementById('resizeMethod');
        const scaleRange = document.getElementById('scaleRange');
        const scaleValue = document.getElementById('scaleValue');
        const newWidth = document.getElementById('newWidth');
        const newHeight = document.getElementById('newHeight');
        const maintainAspect = document.getElementById('maintainAspect');
        const presetSize = document.getElementById('presetSize');
        const resizeImageBtn = document.getElementById('resizeImageBtn');

        // Method change
        resizeMethod.addEventListener('change', (e) => {
            const method = e.target.value;
            document.getElementById('percentageControls').style.display = method === 'percentage' ? 'block' : 'none';
            document.getElementById('pixelControls').style.display = method === 'pixels' ? 'block' : 'none';
            document.getElementById('presetControls').style.display = method === 'preset' ? 'block' : 'none';
            this.updateNewDimensions();
        });

        // Scale slider
        scaleRange.addEventListener('input', (e) => {
            scaleValue.textContent = e.target.value;
            this.updateNewDimensions();
        });

        // Width/Height inputs
        newWidth.addEventListener('input', () => {
            if (maintainAspect.checked && this.originalWidth && this.originalHeight) {
                const ratio = this.originalHeight / this.originalWidth;
                newHeight.value = Math.round(newWidth.value * ratio);
            }
            this.updateNewDimensions();
        });

        newHeight.addEventListener('input', () => {
            if (maintainAspect.checked && this.originalWidth && this.originalHeight) {
                const ratio = this.originalWidth / this.originalHeight;
                newWidth.value = Math.round(newHeight.value * ratio);
            }
            this.updateNewDimensions();
        });

        // Preset size
        presetSize.addEventListener('change', () => {
            this.updateNewDimensions();
        });

        // Resize button
        resizeImageBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.resizeImage();
        });

        // Download resized
        const downloadResized = document.getElementById('downloadResized');
        if (downloadResized) {
            downloadResized.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.downloadResizedImage();
            });
        }
    }

    updateNewDimensions() {
        const method = document.getElementById('resizeMethod').value;
        const newDimensions = document.getElementById('newDimensions');
        let width, height;

        switch (method) {
            case 'percentage':
                const scale = document.getElementById('scaleRange').value / 100;
                width = Math.round(this.originalWidth * scale);
                height = Math.round(this.originalHeight * scale);
                break;
                
            case 'pixels':
                width = parseInt(document.getElementById('newWidth').value) || this.originalWidth;
                height = parseInt(document.getElementById('newHeight').value) || this.originalHeight;
                break;
                
            case 'preset':
                const preset = document.getElementById('presetSize').value;
                const presets = {
                    thumbnail: [150, 150],
                    small: [320, 240],
                    medium: [640, 480],
                    large: [1024, 768],
                    hd: [1280, 720],
                    fullhd: [1920, 1080]
                };
                [width, height] = presets[preset] || [this.originalWidth, this.originalHeight];
                break;
        }

        newDimensions.textContent = `${width}x${height}`;
        this.targetWidth = width;
        this.targetHeight = height;
    }

    async resizeImage() {
        if (!this.currentImageFile || !this.targetWidth || !this.targetHeight) {
            window.toolHubApp.showToast('Erro nas dimensões', 'error');
            return;
        }

        try {
            const resizeImageBtn = document.getElementById('resizeImageBtn');
            resizeImageBtn.textContent = 'Redimensionando...';
            resizeImageBtn.disabled = true;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();

            img.onload = () => {
                canvas.width = this.targetWidth;
                canvas.height = this.targetHeight;

                // Use high quality scaling
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(img, 0, 0, this.targetWidth, this.targetHeight);

                canvas.toBlob((blob) => {
                    if (blob) {
                        this.resizedImageBlob = blob;
                        this.resizedFileName = `${this.currentImageFile.name.split('.')[0]}_${this.targetWidth}x${this.targetHeight}.jpg`;
                        
                        document.getElementById('resizeResult').style.display = 'block';
                        window.toolHubApp.showToast('Imagem redimensionada com sucesso!', 'success');
                    }

                    resizeImageBtn.textContent = 'Redimensionar Imagem';
                    resizeImageBtn.disabled = false;
                }, 'image/jpeg', 0.9);
            };

            const reader = new FileReader();
            reader.onload = (e) => {
                img.src = e.target.result;
            };
            reader.readAsDataURL(this.currentImageFile);

        } catch (error) {
            window.toolHubApp.showToast('Erro no redimensionamento: ' + error.message, 'error');
        }
    }

    downloadResizedImage() {
        if (this.resizedImageBlob && this.resizedFileName) {
            const url = URL.createObjectURL(this.resizedImageBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = this.resizedFileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            window.toolHubApp.showToast('Download iniciado!', 'success');
        }
    }

    resetResizer() {
        const resizeResult = document.getElementById('resizeResult');
        const resizeImageBtn = document.getElementById('resizeImageBtn');

        if (resizeResult) resizeResult.style.display = 'none';
        if (resizeImageBtn) {
            resizeImageBtn.disabled = true;
            resizeImageBtn.textContent = 'Redimensionar Imagem';
        }

        this.resizedImageBlob = null;
        this.resizedFileName = null;
        this.originalWidth = null;
        this.originalHeight = null;
        this.targetWidth = null;
        this.targetHeight = null;
    }

    // ===== COMPRESSOR METHODS =====

    setupCompressorWithImage(file) {
        const compressPreview = document.getElementById('compressPreview');
        const originalFileSize = document.getElementById('originalFileSize');
        const compressImageBtn = document.getElementById('compressImageBtn');

        // Show image preview
        const reader = new FileReader();
        reader.onload = (e) => {
            compressPreview.src = e.target.result;
        };
        reader.readAsDataURL(file);

        originalFileSize.textContent = this.formatFileSize(file.size);
        compressImageBtn.disabled = false;
        this.setupCompressorEvents();
    }

    setupCompressorEvents() {
        const compressQuality = document.getElementById('compressQuality');
        const compressQualityValue = document.getElementById('compressQualityValue');
        const compressImageBtn = document.getElementById('compressImageBtn');

        // Quality slider
        compressQuality.addEventListener('input', (e) => {
            compressQualityValue.textContent = e.target.value;
        });

        // Compress button
        compressImageBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.compressImage();
        });

        // Download compressed
        const downloadCompressed = document.getElementById('downloadCompressed');
        if (downloadCompressed) {
            downloadCompressed.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.downloadCompressedImage();
            });
        }
    }

    async compressImage() {
        if (!this.currentImageFile) {
            window.toolHubApp.showToast('Nenhuma imagem selecionada', 'error');
            return;
        }

        try {
            const compressImageBtn = document.getElementById('compressImageBtn');
            compressImageBtn.textContent = 'Comprimindo...';
            compressImageBtn.disabled = true;

            const quality = document.getElementById('compressQuality').value / 100;
            const format = document.getElementById('compressFormat').value;
            const autoResize = document.getElementById('autoResize').checked;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();

            img.onload = () => {
                let { width, height } = img;

                // Auto resize if image is too large
                if (autoResize && (width > 1920 || height > 1920)) {
                    const ratio = Math.min(1920 / width, 1920 / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }

                canvas.width = width;
                canvas.height = height;

                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(img, 0, 0, width, height);

                const mimeType = format === 'webp' ? 'image/webp' : 'image/jpeg';
                const extension = format === 'webp' ? '.webp' : '.jpg';

                canvas.toBlob((blob) => {
                    if (blob) {
                        this.compressedImageBlob = blob;
                        this.compressedFileName = `${this.currentImageFile.name.split('.')[0]}_compressed${extension}`;
                        
                        // Show results
                        const compressedFileSize = document.getElementById('compressedFileSize');
                        const compressionRatio = document.getElementById('compressionRatio');
                        
                        compressedFileSize.textContent = this.formatFileSize(blob.size);
                        
                        const reduction = ((this.currentImageFile.size - blob.size) / this.currentImageFile.size * 100).toFixed(1);
                        compressionRatio.textContent = `${reduction}%`;
                        
                        document.getElementById('compressResult').style.display = 'block';
                        window.toolHubApp.showToast('Imagem comprimida com sucesso!', 'success');
                    }

                    compressImageBtn.textContent = 'Compressar Imagem';
                    compressImageBtn.disabled = false;
                }, mimeType, quality);
            };

            const reader = new FileReader();
            reader.onload = (e) => {
                img.src = e.target.result;
            };
            reader.readAsDataURL(this.currentImageFile);

        } catch (error) {
            window.toolHubApp.showToast('Erro na compressão: ' + error.message, 'error');
        }
    }

    downloadCompressedImage() {
        if (this.compressedImageBlob && this.compressedFileName) {
            const url = URL.createObjectURL(this.compressedImageBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = this.compressedFileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            window.toolHubApp.showToast('Download iniciado!', 'success');
        }
    }

    resetCompressor() {
        const compressResult = document.getElementById('compressResult');
        const compressImageBtn = document.getElementById('compressImageBtn');
        const compressQuality = document.getElementById('compressQuality');
        const compressQualityValue = document.getElementById('compressQualityValue');

        if (compressResult) compressResult.style.display = 'none';
        if (compressImageBtn) {
            compressImageBtn.disabled = true;
            compressImageBtn.textContent = 'Compressar Imagem';
        }
        if (compressQuality) compressQuality.value = 70;
        if (compressQualityValue) compressQualityValue.textContent = '70';

        this.compressedImageBlob = null;
        this.compressedFileName = null;
    }

    loadCodeTools(container) {
        container.innerHTML = `
            <div class="webtool-input-group">
                <label for="codeInput">Cole seu código:</label>
                <textarea id="codeInput" class="webtool-textarea" placeholder="Cole seu código aqui..."></textarea>
            </div>

            <div style="display: flex; gap: 1rem; margin: 1rem 0; flex-wrap: wrap;">
                <button id="formatJsonBtn" class="btn btn-primary">Formatar JSON</button>
                <button id="minifyJsonBtn" class="btn btn-outline">Minificar JSON</button>
                <button id="validateJsonBtn" class="btn btn-outline">Validar JSON</button>
                <button id="encodeUrlBtn" class="btn btn-outline">Encode URL</button>
                <button id="decodeUrlBtn" class="btn btn-outline">Decode URL</button>
            </div>

            <div id="codeOutput" class="webtool-input-group" style="display: none;">
                <label for="outputArea">Resultado:</label>
                <textarea id="outputArea" class="webtool-textarea" readonly></textarea>
            </div>

            <div id="codeStatus" style="margin-top: 1rem;"></div>
        `;

        this.setupCodeToolsEvents();
    }

    setupCodeToolsEvents() {
        const codeInput = document.getElementById('codeInput');
        const outputArea = document.getElementById('outputArea');
        const codeOutput = document.getElementById('codeOutput');
        const codeStatus = document.getElementById('codeStatus');

        const showOutput = (content, isError = false) => {
            outputArea.value = content;
            codeOutput.style.display = 'block';
            
            if (isError) {
                codeStatus.innerHTML = `<div style="color: var(--destructive); font-weight: 500;">❌ Erro encontrado</div>`;
            } else {
                codeStatus.innerHTML = `<div style="color: var(--accent); font-weight: 500;">✅ Processado com sucesso</div>`;
            }
        };

        document.getElementById('formatJsonBtn').addEventListener('click', (e) => {
            e.preventDefault();
            try {
                const parsed = JSON.parse(codeInput.value);
                showOutput(JSON.stringify(parsed, null, 2));
            } catch (e) {
                showOutput(`Erro: ${e.message}`, true);
            }
        });

        document.getElementById('minifyJsonBtn').addEventListener('click', (e) => {
            e.preventDefault();
            try {
                const parsed = JSON.parse(codeInput.value);
                showOutput(JSON.stringify(parsed));
            } catch (e) {
                showOutput(`Erro: ${e.message}`, true);
            }
        });

        document.getElementById('validateJsonBtn').addEventListener('click', (e) => {
            e.preventDefault();
            try {
                JSON.parse(codeInput.value);
                codeStatus.innerHTML = `<div style="color: var(--accent); font-weight: 500;">✅ JSON válido</div>`;
                codeOutput.style.display = 'none';
            } catch (e) {
                codeStatus.innerHTML = `<div style="color: var(--destructive); font-weight: 500;">❌ JSON inválido: ${e.message}</div>`;
                codeOutput.style.display = 'none';
            }
        });

        document.getElementById('encodeUrlBtn').addEventListener('click', (e) => {
            e.preventDefault();
            showOutput(encodeURIComponent(codeInput.value));
        });

        document.getElementById('decodeUrlBtn').addEventListener('click', (e) => {
            e.preventDefault();
            try {
                showOutput(decodeURIComponent(codeInput.value));
            } catch (e) {
                showOutput(`Erro: ${e.message}`, true);
            }
        });
    }

    loadPdfTools(container) {
        container.innerHTML = `
            <!-- PDF Tools Navigation -->
            <div style="display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap; justify-content: center;">
                <button class="btn btn-outline pdf-category-btn" data-category="basic" style="border-color: var(--primary);">📑 Básico</button>
                <button class="btn btn-outline pdf-category-btn" data-category="pages">📄 Páginas</button>
                <button class="btn btn-outline pdf-category-btn" data-category="content">✍️ Conteúdo</button>
                <button class="btn btn-outline pdf-category-btn" data-category="forms">📋 Formulários</button>
                <button class="btn btn-outline pdf-category-btn" data-category="metadata">🏷️ Metadados</button>
                <button class="btn btn-outline pdf-category-btn" data-category="advanced">⚙️ Avançado</button>
                <button class="btn btn-gradient pdf-category-btn" data-category="visual" style="background: linear-gradient(45deg, #667eea, #764ba2); color: white; border: none;">
                    🎨 Editor Visual
                </button>
            </div>

            <!-- VISUAL EDITOR CATEGORY -->
            <div id="pdfVisualCategory" class="pdf-category-content" style="display: none;">
                <div class="visual-editor-header" style="text-align: center; margin-bottom: 2rem;">
                    <h2>🎨 Editor Visual PDF</h2>
                    <p style="color: #666; margin: 0.5rem 0;">O Editor Visual será aberto em uma nova aba para melhor desempenho!</p>
                    
                    <div style="margin: 1.5rem 0; display: flex; align-items: center; justify-content: center; gap: 1rem;">
                        <button onclick="window.open('pdf-editor.php', '_blank', 'width=1400,height=900')" class="btn btn-gradient">
                            🎨 Abrir Editor Visual
                        </button>
                    </div>
                </div>
                
                <div class="visual-editor-info" style="display: block;">
                    <div class="webtool-card" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
                        <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                            <span style="font-size: 1.5rem;">✨</span>
                            Recursos do Editor Visual
                        </h3>
                        <div style="display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); margin: 1rem 0;">
                            <div>
                                <h4>🎯 Ferramentas Básicas</h4>
                                <ul style="list-style-position: inside; padding-left: 1rem;">
                                    <li>Seleção de elementos</li>
                                    <li>Zoom in/out</li>
                                    <li>Navegação por páginas</li>
                                    <li>Pan e rolagem</li>
                                </ul>
                            </div>
                            <div>
                                <h4>✏️ Desenho</h4>
                                <ul style="list-style-position: inside; padding-left: 1rem;">
                                    <li>Linhas e formas</li>
                                    <li>Retângulos e círculos</li>
                                    <li>Marcador (highlight)</li>
                                    <li>Cores personalizadas</li>
                                </ul>
                            </div>
                            <div>
                                <h4>📝 Texto</h4>
                                <ul style="list-style-position: inside; padding-left: 1rem;">
                                    <li>Adicionar texto clicando</li>
                                    <li>Tamanhos de fonte</li>
                                    <li>Famílias de fontes</li>
                                    <li>Posicionamento livre</li>
                                </ul>
                            </div>
                            <div>
                                <h4>⚡ Produtividade</h4>
                                <ul style="list-style-position: inside; padding-left: 1rem;">
                                    <li>Undo/Redo (Ctrl+Z/Ctrl+Y)</li>
                                    <li>Histórico de ações</li>
                                    <li>Propriedades de elementos</li>
                                    <li>Exportar PDF editado</li>
                                </ul>
                            </div>
                        </div>
                        <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(255,255,255,0.1); border-radius: 8px;">
                            <strong>💡 Dica:</strong> O editor funciona como um Adobe Acrobat, permitindo desenhar diretamente sobre o PDF com alta precisão!
                        </div>
                    </div>
                </div>
            </div>

            <!-- BASIC CATEGORY -->
            <div id="pdfBasicCategory" class="pdf-category-content" style="display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));">
                <!-- Criar PDF -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📄</span>
                        Criar PDF Novo
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label for="newPdfPages">Número de páginas:</label>
                        <input type="number" id="newPdfPages" class="form-input" min="1" value="1">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label for="pageSize">Tamanho:</label>
                        <select id="pageSize" class="form-select">
                            <option value="A4">A4</option>
                            <option value="Letter">Carta</option>
                            <option value="Legal">Legal</option>
                            <option value="A3">A3</option>
                            <option value="A5">A5</option>
                        </select>
                    </div>
                    <button id="createPdfBtn" class="btn btn-primary" style="width: 100%;">Criar PDF</button>
                </div>

                <!-- Juntar PDFs -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📑</span>
                        Juntar PDFs
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="mergePdfFiles" multiple accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="mergeFilesList" style="margin-bottom: 1rem; display: none;">
                        <ul id="mergeFilesUl" style="margin: 0; padding-left: 1.5rem; max-height: 120px; overflow-y: auto;"></ul>
                    </div>
                    <button id="mergePdfsBtn" class="btn btn-primary" style="width: 100%;" disabled>Juntar</button>
                </div>

                <!-- Dividir PDF -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">✂️</span>
                        Dividir PDF
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="splitPdfFile" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="splitPdfInfo" style="margin-bottom: 1rem; display: none;">
                        <small>Páginas: <span id="splitPdfPages">0</span></small>
                    </div>
                    <div id="splitOptions" style="margin-bottom: 1rem; display: none;">
                        <select id="splitMethod" class="form-select" style="margin-bottom: 1rem;">
                            <option value="all">Páginas individuais</option>
                            <option value="range">Intervalo</option>
                            <option value="split">A cada N páginas</option>
                        </select>
                        <div id="rangeOptions" style="display: none;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                                <input type="number" id="startPage" class="form-input" min="1" value="1" placeholder="De">
                                <input type="number" id="endPage" class="form-input" min="1" value="1" placeholder="Até">
                            </div>
                        </div>
                        <div id="splitEveryOptions" style="display: none;">
                            <input type="number" id="splitEvery" class="form-input" min="1" value="2" placeholder="A cada N">
                        </div>
                    </div>
                    <button id="splitPdfBtn" class="btn btn-primary" style="width: 100%;" disabled>Dividir</button>
                </div>

                <!-- Copiar Páginas entre PDFs -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📋</span>
                        Copiar Páginas
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF Origem:</label>
                        <input type="file" id="copySourcePdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF Destino:</label>
                        <input type="file" id="copyDestPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="copyPagesOptions" style="margin-bottom: 1rem; display: none;">
                        <input type="text" id="pagesToCopy" class="form-input" placeholder="Ex: 1,3,5-7">
                        <small style="color: var(--muted-foreground);">Páginas a copiar</small>
                    </div>
                    <button id="copyPagesBtn" class="btn btn-primary" style="width: 100%;" disabled>Copiar</button>
                </div>
            </div>

            <!-- PAGES CATEGORY -->
            <div id="pdfPagesCategory" class="pdf-category-content" style="display: none; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem;">
                <!-- Adicionar Páginas -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">➕</span>
                        Adicionar Páginas
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="addPagesPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="addPagesOptions" style="margin-bottom: 1rem; display: none;">
                        <input type="number" id="numPagesToAdd" class="form-input" min="1" value="1" placeholder="Quantidade">
                        <select id="addPagesPosition" class="form-select" style="margin-top: 0.5rem;">
                            <option value="end">No final</option>
                            <option value="start">No início</option>
                            <option value="custom">Posição específica</option>
                        </select>
                        <input type="number" id="addPagesIndex" class="form-input" style="margin-top: 0.5rem; display: none;" min="1" placeholder="Índice">
                    </div>
                    <button id="addPagesBtn" class="btn btn-primary" style="width: 100%;" disabled>Adicionar</button>
                </div>

                <!-- Inserir Páginas -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📥</span>
                        Inserir Páginas
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF Principal:</label>
                        <input type="file" id="insertMainPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF a Inserir:</label>
                        <input type="file" id="insertSourcePdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="insertOptions" style="margin-bottom: 1rem; display: none;">
                        <input type="number" id="insertAtIndex" class="form-input" min="1" placeholder="Inserir após página">
                    </div>
                    <button id="insertPagesBtn" class="btn btn-primary" style="width: 100%;" disabled>Inserir</button>
                </div>

                <!-- Remover Páginas -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🗑️</span>
                        Remover Páginas
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="removePagesPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="removeOptions" style="margin-bottom: 1rem; display: none;">
                        <input type="text" id="pagesToRemove" class="form-input" placeholder="Ex: 2,4,6-8">
                        <small style="color: var(--muted-foreground);">Páginas a remover</small>
                    </div>
                    <button id="removePagesBtn" class="btn btn-primary" style="width: 100%;" disabled>Remover</button>
                </div>

                <!-- Rotacionar Páginas -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🔄</span>
                        Rotacionar Páginas
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="rotatePdfFile" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="rotateOptions" style="margin-bottom: 1rem; display: none;">
                        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; margin-bottom: 1rem;">
                            <button class="btn btn-outline rotate-btn" data-rotation="90">90°</button>
                            <button class="btn btn-outline rotate-btn" data-rotation="180">180°</button>
                            <button class="btn btn-outline rotate-btn" data-rotation="270">270°</button>
                            <button class="btn btn-outline rotate-btn" data-rotation="-90">-90°</button>
                        </div>
                        <select id="rotatePagesOption" class="form-select">
                            <option value="all">Todas</option>
                            <option value="odd">Ímpares</option>
                            <option value="even">Pares</option>
                            <option value="range">Intervalo</option>
                        </select>
                        <div id="rotateRangeOptions" style="margin-top: 0.5rem; display: none;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                                <input type="number" id="rotateStartPage" class="form-input" min="1" placeholder="De">
                                <input type="number" id="rotateEndPage" class="form-input" min="1" placeholder="Até">
                            </div>
                        </div>
                    </div>
                    <button id="rotatePdfBtn" class="btn btn-primary" style="width: 100%;" disabled>Rotacionar</button>
                </div>
            </div>

            <!-- CONTENT CATEGORY -->
            <div id="pdfContentCategory" class="pdf-category-content" style="display: none; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem;">
                <!-- Desenhar Texto -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">✍️</span>
                        Desenhar Texto
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="drawTextPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="drawTextOptions" style="margin-bottom: 1rem; display: none;">
                        <textarea id="textToDraw" class="form-input" rows="2" placeholder="Texto..."></textarea>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="textSize" class="form-input" value="12" min="6" max="72" placeholder="Tamanho">
                            <select id="textColorDraw" class="form-select">
                                <option value="black">Preto</option>
                                <option value="red">Vermelho</option>
                                <option value="blue">Azul</option>
                                <option value="green">Verde</option>
                            </select>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="textX" class="form-input" value="50" placeholder="X">
                            <input type="number" id="textY" class="form-input" value="700" placeholder="Y">
                        </div>
                        <select id="textFont" class="form-select" style="margin-top: 0.5rem;">
                            <option value="Helvetica">Helvetica</option>
                            <option value="Times-Roman">Times Roman</option>
                            <option value="Courier">Courier</option>
                        </select>
                    </div>
                    <button id="drawTextBtn" class="btn btn-primary" style="width: 100%;" disabled>Desenhar Texto</button>
                </div>

                <!-- Desenhar Imagem -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🖼️</span>
                        Desenhar Imagem
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF:</label>
                        <input type="file" id="drawImagePdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label>Imagem:</label>
                        <input type="file" id="imageToEmbed" accept="image/*" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="drawImageOptions" style="margin-bottom: 1rem; display: none;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                            <input type="number" id="imageX" class="form-input" value="50" placeholder="X">
                            <input type="number" id="imageY" class="form-input" value="500" placeholder="Y">
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="imageWidth" class="form-input" value="200" placeholder="Largura">
                            <input type="number" id="imageHeight" class="form-input" value="200" placeholder="Altura">
                        </div>
                    </div>
                    <button id="drawImageBtn" class="btn btn-primary" style="width: 100%;" disabled>Desenhar Imagem</button>
                </div>

                <!-- Desenhar Página PDF -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📄</span>
                        Desenhar Página PDF
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF Destino:</label>
                        <input type="file" id="drawPageDestPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF Origem:</label>
                        <input type="file" id="drawPageSourcePdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="drawPageOptions" style="margin-bottom: 1rem; display: none;">
                        <input type="number" id="pageIndexToDraw" class="form-input" min="1" value="1" placeholder="Página">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="drawPageX" class="form-input" value="0" placeholder="X">
                            <input type="number" id="drawPageY" class="form-input" value="0" placeholder="Y">
                        </div>
                    </div>
                    <button id="drawPageBtn" class="btn btn-primary" style="width: 100%;" disabled>Desenhar Página</button>
                </div>

                <!-- Desenhar Formas -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">⬛</span>
                        Desenhar Formas
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="drawShapesPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="drawShapesOptions" style="margin-bottom: 1rem; display: none;">
                        <select id="shapeType" class="form-select" style="margin-bottom: 0.5rem;">
                            <option value="rectangle">Retângulo</option>
                            <option value="square">Quadrado</option>
                            <option value="circle">Círculo</option>
                            <option value="ellipse">Elipse</option>
                            <option value="line">Linha</option>
                        </select>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                            <input type="number" id="shapeX" class="form-input" value="100" placeholder="X">
                            <input type="number" id="shapeY" class="form-input" value="600" placeholder="Y">
                        </div>
                        <div id="shapeSizeInputs" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="shapeWidth" class="form-input" value="100" placeholder="Largura">
                            <input type="number" id="shapeHeight" class="form-input" value="80" placeholder="Altura">
                        </div>
                        <select id="shapeColor" class="form-select" style="margin-top: 0.5rem;">
                            <option value="black">Preto</option>
                            <option value="red">Vermelho</option>
                            <option value="blue">Azul</option>
                            <option value="green">Verde</option>
                        </select>
                    </div>
                    <button id="drawShapesBtn" class="btn btn-primary" style="width: 100%;" disabled>Desenhar</button>
                </div>

                <!-- Desenhar SVG -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🎨</span>
                        Desenhar SVG Path
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="drawSvgPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="drawSvgOptions" style="margin-bottom: 1rem; display: none;">
                        <textarea id="svgPath" class="form-input" rows="2" placeholder="SVG Path (d=...)"></textarea>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="svgX" class="form-input" value="100" placeholder="X">
                            <input type="number" id="svgY" class="form-input" value="500" placeholder="Y">
                        </div>
                        <select id="svgColor" class="form-select" style="margin-top: 0.5rem;">
                            <option value="black">Preto</option>
                            <option value="red">Vermelho</option>
                            <option value="blue">Azul</option>
                            <option value="green">Verde</option>
                        </select>
                    </div>
                    <button id="drawSvgBtn" class="btn btn-primary" style="width: 100%;" disabled>Desenhar SVG</button>
                </div>

                <!-- Medir Texto -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📏</span>
                        Medir Texto
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <textarea id="textToMeasure" class="form-input" rows="2" placeholder="Digite o texto..."></textarea>
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                            <input type="number" id="measureFontSize" class="form-input" value="12" placeholder="Tamanho">
                            <select id="measureFont" class="form-select">
                                <option value="Helvetica">Helvetica</option>
                                <option value="Times-Roman">Times</option>
                                <option value="Courier">Courier</option>
                            </select>
                        </div>
                    </div>
                    <button id="measureTextBtn" class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;">Medir</button>
                    <div id="textMeasurements" style="display: none; background: var(--muted); padding: 1rem; border-radius: var(--radius);">
                        <div>Largura: <strong id="textWidth">0</strong> px</div>
                        <div>Altura: <strong id="textHeight">0</strong> px</div>
                    </div>
                </div>
            </div>

            <!-- FORMS CATEGORY -->
            <div id="pdfFormsCategory" class="pdf-category-content" style="display: none; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem;">
                <!-- Criar Formulário -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📝</span>
                        Criar Formulário
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="createFormPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                        <small style="color: var(--muted-foreground);">Ou deixe vazio para novo PDF</small>
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <input type="text" id="fieldName" class="form-input" placeholder="Nome do campo">
                        <select id="fieldType" class="form-select" style="margin-top: 0.5rem;">
                            <option value="text">Texto</option>
                            <option value="checkbox">Checkbox</option>
                            <option value="radio">Radio</option>
                            <option value="dropdown">Dropdown</option>
                        </select>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="fieldX" class="form-input" value="50" placeholder="X">
                            <input type="number" id="fieldY" class="form-input" value="700" placeholder="Y">
                        </div>
                    </div>
                    <button id="createFormBtn" class="btn btn-primary" style="width: 100%;">Adicionar Campo</button>
                </div>

                <!-- Preencher Formulário -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">✏️</span>
                        Preencher Formulário
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="fillFormPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="fillFormFields" style="margin-bottom: 1rem; display: none;">
                        <small style="color: var(--muted-foreground);">Campos encontrados aparecerão aqui</small>
                    </div>
                    <button id="fillFormBtn" class="btn btn-primary" style="width: 100%;" disabled>Preencher</button>
                </div>

                <!-- Achatar Formulário -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🔒</span>
                        Achatar Formulário
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="flattenFormPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                        <small style="color: var(--muted-foreground);">Torna campos não editáveis</small>
                    </div>
                    <button id="flattenFormBtn" class="btn btn-primary" style="width: 100%;" disabled>Achatar</button>
                </div>
            </div>

            <!-- METADATA CATEGORY -->
            <div id="pdfMetadataCategory" class="pdf-category-content" style="display: none; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem;">
                <!-- Ler Metadados -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">ℹ️</span>
                        Ler Metadados
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="readMetaPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="metadataDisplay" style="display: none; background: var(--muted); padding: 1rem; border-radius: var(--radius); font-size: 0.875rem;">
                        <div style="margin-bottom: 0.5rem;"><strong>Título:</strong> <span id="metaTitle">-</span></div>
                        <div style="margin-bottom: 0.5rem;"><strong>Autor:</strong> <span id="metaAuthor">-</span></div>
                        <div style="margin-bottom: 0.5rem;"><strong>Assunto:</strong> <span id="metaSubject">-</span></div>
                        <div style="margin-bottom: 0.5rem;"><strong>Criador:</strong> <span id="metaCreator">-</span></div>
                        <div style="margin-bottom: 0.5rem;"><strong>Produtor:</strong> <span id="metaProducer">-</span></div>
                        <div style="margin-bottom: 0.5rem;"><strong>Criado:</strong> <span id="metaCreated">-</span></div>
                        <div><strong>Modificado:</strong> <span id="metaModified">-</span></div>
                    </div>
                </div>

                <!-- Definir Metadados -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🏷️</span>
                        Definir Metadados
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="setMetaPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="setMetaOptions" style="margin-bottom: 1rem; display: none;">
                        <input type="text" id="setTitle" class="form-input" placeholder="Título" style="margin-bottom: 0.5rem;">
                        <input type="text" id="setAuthor" class="form-input" placeholder="Autor" style="margin-bottom: 0.5rem;">
                        <input type="text" id="setSubject" class="form-input" placeholder="Assunto" style="margin-bottom: 0.5rem;">
                        <input type="text" id="setCreator" class="form-input" placeholder="Criador" style="margin-bottom: 0.5rem;">
                        <input type="text" id="setProducer" class="form-input" placeholder="Produtor">
                    </div>
                    <button id="setMetaBtn" class="btn btn-primary" style="width: 100%;" disabled>Salvar Metadados</button>
                </div>

                <!-- Preferências do Visualizador -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">👁️</span>
                        Preferências de Visualização
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="viewerPrefPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="viewerPrefOptions" style="margin-bottom: 1rem; display: none;">
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <input type="checkbox" id="hideToolbar"> Ocultar toolbar
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <input type="checkbox" id="hideMenubar"> Ocultar menubar
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <input type="checkbox" id="hideWindowUI"> Ocultar UI da janela
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <input type="checkbox" id="fitWindow"> Ajustar à janela
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem;">
                            <input type="checkbox" id="centerWindow"> Centralizar janela
                        </label>
                    </div>
                    <button id="setViewerPrefBtn" class="btn btn-primary" style="width: 100%;" disabled>Salvar Preferências</button>
                </div>
            </div>

            <!-- ADVANCED CATEGORY -->
            <div id="pdfAdvancedCategory" class="pdf-category-content" style="display: none; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem;">
                <!-- Adicionar Anexos -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📎</span>
                        Adicionar Anexos
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF:</label>
                        <input type="file" id="attachPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label>Arquivo para anexar:</label>
                        <input type="file" id="fileToAttach" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="attachOptions" style="margin-bottom: 1rem; display: none;">
                        <input type="text" id="attachmentName" class="form-input" placeholder="Nome do anexo">
                    </div>
                    <button id="addAttachmentBtn" class="btn btn-primary" style="width: 100%;" disabled>Adicionar Anexo</button>
                </div>

                <!-- Embed Fontes -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🔤</span>
                        Embed Fontes Personalizadas
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label>PDF:</label>
                        <input type="file" id="embedFontPdf" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label>Fonte (.ttf, .otf):</label>
                        <input type="file" id="fontFile" accept=".ttf,.otf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="embedFontOptions" style="margin-bottom: 1rem; display: none;">
                        <textarea id="textWithFont" class="form-input" rows="2" placeholder="Texto a desenhar..."></textarea>
                        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5rem; margin-top: 0.5rem;">
                            <input type="number" id="fontX" class="form-input" value="50" placeholder="X">
                            <input type="number" id="fontY" class="form-input" value="700" placeholder="Y">
                            <input type="number" id="fontSize" class="form-input" value="24" placeholder="Tamanho">
                        </div>
                    </div>
                    <button id="embedFontBtn" class="btn btn-primary" style="width: 100%;" disabled>Aplicar Fonte</button>
                </div>

                <!-- Compactar PDF -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">📦</span>
                        Compactar PDF
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <input type="file" id="compressPdfFile" accept=".pdf" class="form-input" style="padding: 0.5rem;">
                    </div>
                    <div id="compressInfo" style="margin-bottom: 1rem; display: none; font-size: 0.875rem;">
                        <div>Original: <span id="originalPdfSize">-</span></div>
                        <div>Páginas: <span id="originalPdfPages">-</span></div>
                    </div>
                    <button id="compressPdfBtn" class="btn btn-primary" style="width: 100%;" disabled>Compactar</button>
                    <div id="compressResult" style="display: none; margin-top: 1rem; background: var(--muted); padding: 1rem; border-radius: var(--radius);">
                        <strong>✅ Compactado!</strong><br>
                        <div>Novo: <span id="compressedPdfSize">-</span></div>
                        <div>Economia: <span id="compressionSavings">-</span></div>
                        <button id="downloadCompressedPdf" class="btn btn-outline" style="width: 100%; margin-top: 0.5rem;">Baixar</button>
                    </div>
                </div>
            </div>

            <div id="pdfProcessing" style="display: none; text-align: center; margin-top: 2rem;">
                <div style="display: inline-block; width: 40px; height: 40px; border: 4px solid var(--border); border-radius: 50%; border-top-color: var(--primary); animation: spin 1s ease-in-out infinite; margin-bottom: 1rem;"></div>
                <p id="processingMessage">Processando PDF...</p>
            </div>
        `;

        this.setupPdfCategoryNav();
        this.setupPdfToolsEvents();
    }

    setupPdfCategoryNav() {
        const categoryBtns = document.querySelectorAll('.pdf-category-btn');
        
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const category = e.currentTarget.dataset.category;
                
                // Update active button
                categoryBtns.forEach(b => {
                    b.classList.remove('btn-primary');
                    b.classList.add('btn-outline');
                    b.style.borderColor = '';
                    b.style.background = '';
                });
                e.currentTarget.classList.remove('btn-outline');
                
                if (category === 'visual') {
                    // Abrir Editor Visual em nova aba
                    window.open('pdf-editor.php', '_blank', 'width=1400,height=900');
                    window.toolHubApp.showToast('🎨 Editor Visual PDF aberto em nova aba!', 'success');
                    
                    // Reset button style
                    categoryBtns.forEach(b => {
                        b.classList.remove('btn-primary');
                        b.classList.add('btn-outline');
                        b.style.borderColor = '';
                        b.style.background = '';
                    });
                    return;
                } else {
                    e.currentTarget.classList.add('btn-primary');
                }
                
                // Show/hide categories
                document.querySelectorAll('.pdf-category-content').forEach(cat => {
                    cat.style.display = 'none';
                });
                
                const targetCategory = document.getElementById(`pdf${category.charAt(0).toUpperCase() + category.slice(1)}Category`);
                if (targetCategory) {
                    targetCategory.style.display = 'grid';
                }
            });
        });
    }

    loadUtilityTools(container) {
        container.innerHTML = `
            <div style="display: grid; gap: 2rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
                <!-- Gerador de Senha -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">🔐</span>
                        Gerador de Senha
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem;">Comprimento: <span id="lengthValue">12</span></label>
                        <input type="range" id="passwordLength" min="4" max="50" value="12" style="width: 100%;">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <input type="checkbox" id="includeUpper" checked> Maiúsculas
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <input type="checkbox" id="includeLower" checked> Minúsculas
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            <input type="checkbox" id="includeNumbers" checked> Números
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                            <input type="checkbox" id="includeSymbols"> Símbolos
                        </label>
                    </div>
                    <button id="generatePassword" class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;">Gerar Senha</button>
                    <input type="text" id="generatedPassword" readonly class="form-input" placeholder="Senha gerada aparecerá aqui...">
                    <button id="copyPasswordBtn" class="btn btn-outline" style="width: 100%; margin-top: 0.5rem;">Copiar Senha</button>
                </div>

                <!-- Calculadora de Hash -->
                <div class="webtool-card" style="text-align: left;">
                    <h3 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.5rem;">#️⃣</span>
                        Calculadora de Hash
                    </h3>
                    <div style="margin-bottom: 1rem;">
                        <label for="hashInput">Texto para hash:</label>
                        <input type="text" id="hashInput" class="form-input" placeholder="Digite o texto...">
                    </div>
                    <div style="margin-bottom: 1rem;">
                        <label for="hashAlgorithm">Algoritmo:</label>
                        <select id="hashAlgorithm" class="form-select">
                            <option value="SHA-256">SHA-256</option>
                            <option value="SHA-1">SHA-1</option>
                            <option value="SHA-512">SHA-512</option>
                        </select>
                    </div>
                    <button id="calculateHash" class="btn btn-primary" style="width: 100%; margin-bottom: 1rem;">Calcular Hash</button>
                    <textarea id="hashResult" readonly class="webtool-textarea" style="min-height: 80px;" placeholder="Hash aparecerá aqui..."></textarea>
                    <button id="copyHashBtn" class="btn btn-outline" style="width: 100%; margin-top: 0.5rem;">Copiar Hash</button>
                </div>
            </div>
        `;

        this.setupUtilityToolsEvents();
    }

    setupUtilityToolsEvents() {
        // Password Generator
        const lengthSlider = document.getElementById('passwordLength');
        const lengthValue = document.getElementById('lengthValue');
        const generateBtn = document.getElementById('generatePassword');
        const passwordOutput = document.getElementById('generatedPassword');

        lengthSlider.addEventListener('input', (e) => {
            lengthValue.textContent = e.target.value;
        });

        generateBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const length = parseInt(lengthSlider.value);
            const includeUpper = document.getElementById('includeUpper').checked;
            const includeLower = document.getElementById('includeLower').checked;
            const includeNumbers = document.getElementById('includeNumbers').checked;
            const includeSymbols = document.getElementById('includeSymbols').checked;

            let charset = '';
            if (includeUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            if (includeLower) charset += 'abcdefghijklmnopqrstuvwxyz';
            if (includeNumbers) charset += '0123456789';
            if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

            if (!charset) {
                window.toolHubApp.showToast('Selecione pelo menos uma opção', 'error');
                return;
            }

            let password = '';
            for (let i = 0; i < length; i++) {
                password += charset.charAt(Math.floor(Math.random() * charset.length));
            }

            passwordOutput.value = password;
        });

        // Copy password button
        const copyPasswordBtn = document.getElementById('copyPasswordBtn');
        if (copyPasswordBtn) {
            copyPasswordBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const passwordOutput = document.getElementById('generatedPassword');
                if (passwordOutput.value) {
                    passwordOutput.select();
                    document.execCommand('copy');
                    window.toolHubApp.showToast('Senha copiada!', 'success');
                } else {
                    window.toolHubApp.showToast('Nenhuma senha para copiar', 'error');
                }
            });
        }

        // Hash Calculator
        const hashInput = document.getElementById('hashInput');
        const calculateHashBtn = document.getElementById('calculateHash');
        const hashResult = document.getElementById('hashResult');

        calculateHashBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const text = hashInput.value;
            const algorithm = document.getElementById('hashAlgorithm').value;
            
            if (!text) {
                window.toolHubApp.showToast('Digite um texto para calcular o hash', 'error');
                return;
            }

            try {
                const encoder = new TextEncoder();
                const data = encoder.encode(text);
                const hashBuffer = await crypto.subtle.digest(algorithm, data);
                const hashArray = Array.from(new Uint8Array(hashBuffer));
                const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
                hashResult.value = hashHex;
            } catch (error) {
                window.toolHubApp.showToast('Erro ao calcular hash', 'error');
            }
        });

        // Copy hash button
        const copyHashBtn = document.getElementById('copyHashBtn');
        if (copyHashBtn) {
            copyHashBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const hashResult = document.getElementById('hashResult');
                if (hashResult.value) {
                    hashResult.select();
                    document.execCommand('copy');
                    window.toolHubApp.showToast('Hash copiado!', 'success');
                } else {
                    window.toolHubApp.showToast('Nenhum hash para copiar', 'error');
                }
            });
        }
    }

    // ===== PDF TOOLS METHODS =====

    setupPdfToolsEvents() {
        // Juntar PDFs
        const mergePdfFiles = document.getElementById('mergePdfFiles');
        const mergePdfsBtn = document.getElementById('mergePdfsBtn');
        const mergeFilesList = document.getElementById('mergeFilesList');
        const mergeFilesUl = document.getElementById('mergeFilesUl');

        if (mergePdfFiles) {
            mergePdfFiles.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                if (files.length > 1) {
                    mergePdfsBtn.disabled = false;
                    mergeFilesList.style.display = 'block';
                    mergeFilesUl.innerHTML = files.map(file => `<li>${file.name} (${this.formatFileSize(file.size)})</li>`).join('');
                } else {
                    mergePdfsBtn.disabled = true;
                    mergeFilesList.style.display = 'none';
                }
            });
        }

        if (mergePdfsBtn) {
            mergePdfsBtn.addEventListener('click', () => this.mergePdfs(mergePdfFiles.files));
        }

        // Dividir PDF
        const splitPdfFile = document.getElementById('splitPdfFile');
        const splitPdfBtn = document.getElementById('splitPdfBtn');
        const splitMethod = document.getElementById('splitMethod');

        if (splitPdfFile) {
            splitPdfFile.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (file) {
                    await this.analyzePdfForSplit(file);
                }
            });
        }

        if (splitMethod) {
            splitMethod.addEventListener('change', (e) => {
                const method = e.target.value;
                document.getElementById('rangeOptions').style.display = method === 'range' ? 'block' : 'none';
                document.getElementById('splitEveryOptions').style.display = method === 'split' ? 'block' : 'none';
            });
        }

        if (splitPdfBtn) {
            splitPdfBtn.addEventListener('click', () => this.splitPdf());
        }

        // === ROTACIONAR PDF ===
        const rotatePdfFile = document.getElementById('rotatePdfFile');
        const rotatePdfBtn = document.getElementById('rotatePdfBtn');
        const rotatePagesOption = document.getElementById('rotatePagesOption');
        const rotateButtons = document.querySelectorAll('.rotate-btn');

        if (rotatePdfFile) {
            rotatePdfFile.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('rotateOptions').style.display = 'block';
                    this.currentRotateFile = e.target.files[0];
                }
            });
        }

        if (rotatePagesOption) {
            rotatePagesOption.addEventListener('change', (e) => {
                const value = e.target.value;
                document.getElementById('rotateRangeOptions').style.display = value === 'range' ? 'block' : 'none';
            });
        }

        rotateButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                rotateButtons.forEach(b => {
                    b.classList.remove('btn-primary');
                    b.classList.add('btn-outline');
                });
                e.target.classList.remove('btn-outline');
                e.target.classList.add('btn-primary');
                
                this.selectedRotation = parseInt(e.target.dataset.rotation);
                if (rotatePdfBtn) rotatePdfBtn.disabled = false;
            });
        });

        if (rotatePdfBtn) {
            rotatePdfBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.rotatePdf();
            });
        }

        // === COMPACTAR PDF ===
        const compressPdfFile = document.getElementById('compressPdfFile');
        const compressPdfBtn = document.getElementById('compressPdfBtn');
        const downloadCompressedPdf = document.getElementById('downloadCompressedPdf');

        if (compressPdfFile) {
            compressPdfFile.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (file) {
                    const arrayBuffer = await file.arrayBuffer();
                    const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
                    document.getElementById('originalPdfSize').textContent = this.formatFileSize(file.size);
                    document.getElementById('originalPdfPages').textContent = pdfDoc.getPageCount();
                    document.getElementById('compressInfo').style.display = 'block';
                    compressPdfBtn.disabled = false;
                    this.currentCompressFile = file;
                }
            });
        }

        if (compressPdfBtn) {
            compressPdfBtn.addEventListener('click', () => this.compressPdf());
        }

        if (downloadCompressedPdf) {
            downloadCompressedPdf.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (this.compressedPdfBlob) {
                    this.downloadFile(this.compressedPdfBlob, 'pdf_compactado.pdf', 'application/pdf');
                }
            });
        }

        // Criar PDF em Branco
        const createPdfBtn = document.getElementById('createPdfBtn');
        if (createPdfBtn) {
            createPdfBtn.addEventListener('click', () => this.createBlankPdf());
        }

        // === COPIAR PÁGINAS ===
        const copySourcePdf = document.getElementById('copySourcePdf');
        const copyDestPdf = document.getElementById('copyDestPdf');
        const copyPagesBtn = document.getElementById('copyPagesBtn');

        if (copySourcePdf && copyDestPdf) {
            const checkCopyFiles = () => {
                const hasSource = copySourcePdf.files.length > 0;
                const hasDest = copyDestPdf.files.length > 0;
                if (hasSource && hasDest) {
                    document.getElementById('copyPagesOptions').style.display = 'block';
                    copyPagesBtn.disabled = false;
                } else {
                    copyPagesBtn.disabled = true;
                }
            };
            copySourcePdf.addEventListener('change', checkCopyFiles);
            copyDestPdf.addEventListener('change', checkCopyFiles);
        }

        if (copyPagesBtn) {
            copyPagesBtn.addEventListener('click', () => this.copyPagesBetweenPdfs());
        }

        // === ADICIONAR PÁGINAS ===
        const addPagesPdf = document.getElementById('addPagesPdf');
        const addPagesBtn = document.getElementById('addPagesBtn');
        const addPagesPosition = document.getElementById('addPagesPosition');

        if (addPagesPdf) {
            addPagesPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('addPagesOptions').style.display = 'block';
                    addPagesBtn.disabled = false;
                    this.currentAddPagesPdf = e.target.files[0];
                }
            });
        }

        if (addPagesPosition) {
            addPagesPosition.addEventListener('change', (e) => {
                document.getElementById('addPagesIndex').style.display = e.target.value === 'custom' ? 'block' : 'none';
            });
        }

        if (addPagesBtn) {
            addPagesBtn.addEventListener('click', () => this.addPagesToPdf());
        }

        // === INSERIR PÁGINAS ===
        const insertMainPdf = document.getElementById('insertMainPdf');
        const insertSourcePdf = document.getElementById('insertSourcePdf');
        const insertPagesBtn = document.getElementById('insertPagesBtn');

        if (insertMainPdf && insertSourcePdf) {
            const checkInsertFiles = () => {
                const hasMain = insertMainPdf.files.length > 0;
                const hasSource = insertSourcePdf.files.length > 0;
                if (hasMain && hasSource) {
                    document.getElementById('insertOptions').style.display = 'block';
                    insertPagesBtn.disabled = false;
                    this.currentInsertMainPdf = insertMainPdf.files[0];
                    this.currentInsertSourcePdf = insertSourcePdf.files[0];
                } else {
                    insertPagesBtn.disabled = true;
                }
            };
            insertMainPdf.addEventListener('change', checkInsertFiles);
            insertSourcePdf.addEventListener('change', checkInsertFiles);
        }

        if (insertPagesBtn) {
            insertPagesBtn.addEventListener('click', () => this.insertPagesIntoPdf());
        }

        // === REMOVER PÁGINAS ===
        const removePagesPdf = document.getElementById('removePagesPdf');
        const removePagesBtn = document.getElementById('removePagesBtn');

        if (removePagesPdf) {
            removePagesPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('removeOptions').style.display = 'block';
                    removePagesBtn.disabled = false;
                    this.currentRemovePagesPdf = e.target.files[0];
                }
            });
        }

        if (removePagesBtn) {
            removePagesBtn.addEventListener('click', () => this.removePagesFromPdf());
        }

        // === DESENHAR TEXTO ===
        const drawTextPdf = document.getElementById('drawTextPdf');
        const drawTextBtn = document.getElementById('drawTextBtn');

        if (drawTextPdf) {
            drawTextPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('drawTextOptions').style.display = 'block';
                    drawTextBtn.disabled = false;
                    this.currentDrawTextPdf = e.target.files[0];
                }
            });
        }

        if (drawTextBtn) {
            drawTextBtn.addEventListener('click', () => this.drawTextOnPdf());
        }

        // === DESENHAR IMAGEM ===
        const drawImagePdf = document.getElementById('drawImagePdf');
        const imageToEmbed = document.getElementById('imageToEmbed');
        const drawImageBtn = document.getElementById('drawImageBtn');

        if (drawImagePdf && imageToEmbed) {
            const checkDrawImageFiles = () => {
                const hasPdf = drawImagePdf.files.length > 0;
                const hasImage = imageToEmbed.files.length > 0;
                if (hasPdf && hasImage) {
                    document.getElementById('drawImageOptions').style.display = 'block';
                    drawImageBtn.disabled = false;
                    this.currentDrawImagePdf = drawImagePdf.files[0];
                    this.currentImageToEmbed = imageToEmbed.files[0];
                } else {
                    drawImageBtn.disabled = true;
                }
            };
            drawImagePdf.addEventListener('change', checkDrawImageFiles);
            imageToEmbed.addEventListener('change', checkDrawImageFiles);
        }

        if (drawImageBtn) {
            drawImageBtn.addEventListener('click', () => this.drawImageOnPdf());
        }

        // === DESENHAR PÁGINA PDF ===
        const drawPageDestPdf = document.getElementById('drawPageDestPdf');
        const drawPageSourcePdf = document.getElementById('drawPageSourcePdf');
        const drawPageBtn = document.getElementById('drawPageBtn');

        if (drawPageDestPdf && drawPageSourcePdf) {
            const checkDrawPageFiles = () => {
                const hasDest = drawPageDestPdf.files.length > 0;
                const hasSource = drawPageSourcePdf.files.length > 0;
                if (hasDest && hasSource) {
                    document.getElementById('drawPageOptions').style.display = 'block';
                    drawPageBtn.disabled = false;
                    this.currentDrawPageDestPdf = drawPageDestPdf.files[0];
                    this.currentDrawPageSourcePdf = drawPageSourcePdf.files[0];
                } else {
                    drawPageBtn.disabled = true;
                }
            };
            drawPageDestPdf.addEventListener('change', checkDrawPageFiles);
            drawPageSourcePdf.addEventListener('change', checkDrawPageFiles);
        }

        if (drawPageBtn) {
            drawPageBtn.addEventListener('click', () => this.drawPdfPageOnPdf());
        }

        // === DESENHAR FORMAS ===
        const drawShapesPdf = document.getElementById('drawShapesPdf');
        const drawShapesBtn = document.getElementById('drawShapesBtn');

        if (drawShapesPdf) {
            drawShapesPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('drawShapesOptions').style.display = 'block';
                    drawShapesBtn.disabled = false;
                    this.currentDrawShapesPdf = e.target.files[0];
                }
            });
        }

        if (drawShapesBtn) {
            drawShapesBtn.addEventListener('click', () => this.drawShapesOnPdf());
        }

        // === DESENHAR SVG ===
        const drawSvgPdf = document.getElementById('drawSvgPdf');
        const drawSvgBtn = document.getElementById('drawSvgBtn');

        if (drawSvgPdf) {
            drawSvgPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('drawSvgOptions').style.display = 'block';
                    drawSvgBtn.disabled = false;
                    this.currentDrawSvgPdf = e.target.files[0];
                }
            });
        }

        if (drawSvgBtn) {
            drawSvgBtn.addEventListener('click', () => this.drawSvgPathOnPdf());
        }

        // === MEDIR TEXTO ===
        const measureTextBtn = document.getElementById('measureTextBtn');
        if (measureTextBtn) {
            measureTextBtn.addEventListener('click', () => this.measureText());
        }

        // === CRIAR FORMULÁRIO ===
        const createFormBtn = document.getElementById('createFormBtn');
        const createFormPdf = document.getElementById('createFormPdf');

        if (createFormPdf) {
            createFormPdf.addEventListener('change', (e) => {
                this.currentCreateFormPdf = e.target.files[0];
            });
        }

        if (createFormBtn) {
            createFormBtn.addEventListener('click', () => this.createFormField());
        }

        // === PREENCHER FORMULÁRIO ===
        const fillFormPdf = document.getElementById('fillFormPdf');
        const fillFormBtn = document.getElementById('fillFormBtn');

        if (fillFormPdf) {
            fillFormPdf.addEventListener('change', async (e) => {
                if (e.target.files[0]) {
                    await this.analyzeFormFields(e.target.files[0]);
                    fillFormBtn.disabled = false;
                }
            });
        }

        if (fillFormBtn) {
            fillFormBtn.addEventListener('click', () => this.fillFormFields());
        }

        // === ACHATAR FORMULÁRIO ===
        const flattenFormPdf = document.getElementById('flattenFormPdf');
        const flattenFormBtn = document.getElementById('flattenFormBtn');

        if (flattenFormPdf) {
            flattenFormPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    flattenFormBtn.disabled = false;
                    this.currentFlattenFormPdf = e.target.files[0];
                }
            });
        }

        if (flattenFormBtn) {
            flattenFormBtn.addEventListener('click', () => this.flattenForm());
        }

        // === LER METADADOS ===
        const readMetaPdf = document.getElementById('readMetaPdf');
        if (readMetaPdf) {
            readMetaPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    this.readMetadata(e.target.files[0]);
                }
            });
        }

        // === DEFINIR METADADOS ===
        const setMetaPdf = document.getElementById('setMetaPdf');
        const setMetaBtn = document.getElementById('setMetaBtn');

        if (setMetaPdf) {
            setMetaPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('setMetaOptions').style.display = 'block';
                    setMetaBtn.disabled = false;
                    this.currentSetMetaPdf = e.target.files[0];
                }
            });
        }

        if (setMetaBtn) {
            setMetaBtn.addEventListener('click', () => this.setMetadata());
        }

        // === PREFERÊNCIAS DO VISUALIZADOR ===
        const viewerPrefPdf = document.getElementById('viewerPrefPdf');
        const setViewerPrefBtn = document.getElementById('setViewerPrefBtn');

        if (viewerPrefPdf) {
            viewerPrefPdf.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    document.getElementById('viewerPrefOptions').style.display = 'block';
                    setViewerPrefBtn.disabled = false;
                    this.currentViewerPrefPdf = e.target.files[0];
                }
            });
        }

        if (setViewerPrefBtn) {
            setViewerPrefBtn.addEventListener('click', () => this.setViewerPreferences());
        }

        // === ADICIONAR ANEXOS ===
        const attachPdf = document.getElementById('attachPdf');
        const fileToAttach = document.getElementById('fileToAttach');
        const addAttachmentBtn = document.getElementById('addAttachmentBtn');

        if (attachPdf && fileToAttach) {
            const checkAttachFiles = () => {
                const hasPdf = attachPdf.files.length > 0;
                const hasFile = fileToAttach.files.length > 0;
                if (hasPdf && hasFile) {
                    document.getElementById('attachOptions').style.display = 'block';
                    addAttachmentBtn.disabled = false;
                    this.currentAttachPdf = attachPdf.files[0];
                    this.currentFileToAttach = fileToAttach.files[0];
                } else {
                    addAttachmentBtn.disabled = true;
                }
            };
            attachPdf.addEventListener('change', checkAttachFiles);
            fileToAttach.addEventListener('change', checkAttachFiles);
        }

        if (addAttachmentBtn) {
            addAttachmentBtn.addEventListener('click', () => this.addAttachmentToPdf());
        }

        // === EMBED FONTES ===
        const embedFontPdf = document.getElementById('embedFontPdf');
        const fontFile = document.getElementById('fontFile');
        const embedFontBtn = document.getElementById('embedFontBtn');

        if (embedFontPdf && fontFile) {
            const checkFontFiles = () => {
                const hasPdf = embedFontPdf.files.length > 0;
                const hasFont = fontFile.files.length > 0;
                if (hasPdf && hasFont) {
                    document.getElementById('embedFontOptions').style.display = 'block';
                    embedFontBtn.disabled = false;
                    this.currentEmbedFontPdf = embedFontPdf.files[0];
                    this.currentFontFile = fontFile.files[0];
                } else {
                    embedFontBtn.disabled = true;
                }
            };
            embedFontPdf.addEventListener('change', checkFontFiles);
            fontFile.addEventListener('change', checkFontFiles);
        }

        if (embedFontBtn) {
            embedFontBtn.addEventListener('click', () => this.embedCustomFont());
        }

        // === EDITOR VISUAL PDF ===
        this.setupVisualEditorEvents();
    }

    setupVisualEditorEvents() {
        // Editor Visual agora é aberto em nova aba via pdf-editor.php
        // Nenhum evento necessário aqui - o botão abre a nova janela diretamente
        console.log('Editor Visual configurado para abrir em nova aba');
    }

    async mergePdfs(files) {
        this.showProcessing(true, 'Juntando PDFs...');
        try {
            const mergedPdf = await PDFLib.PDFDocument.create();
            
            for (const file of files) {
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
                const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
                copiedPages.forEach((page) => mergedPdf.addPage(page));
            }

            const pdfBytes = await mergedPdf.save();
            this.downloadFile(pdfBytes, 'pdfs_unidos.pdf', 'application/pdf');
            window.toolHubApp.showToast('PDFs juntados com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao juntar PDFs:', error);
            window.toolHubApp.showToast('Erro ao juntar PDFs', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async analyzePdfForSplit(file) {
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            const pageCount = pdfDoc.getPageCount();
            
            document.getElementById('splitPdfPages').textContent = pageCount;
            document.getElementById('splitPdfSize').textContent = this.formatFileSize(file.size);
            document.getElementById('splitPdfInfo').style.display = 'block';
            document.getElementById('splitOptions').style.display = 'block';
            
            // Update max values for inputs
            document.getElementById('startPage').max = pageCount;
            document.getElementById('endPage').max = pageCount;
            document.getElementById('endPage').value = pageCount;
            
            document.getElementById('splitPdfBtn').disabled = false;
            this.currentSplitFile = file;
        } catch (error) {
            window.toolHubApp.showToast('Erro ao analisar PDF', 'error');
        }
    }

    async splitPdf() {
        if (!this.currentSplitFile) return;
        
        const method = document.getElementById('splitMethod').value;
        this.showProcessing(true, 'Dividindo PDF...');
        
        try {
            const arrayBuffer = await this.currentSplitFile.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            const pageCount = pdfDoc.getPageCount();

            switch (method) {
                case 'all':
                    await this.splitIntoPages(pdfDoc, pageCount);
                    break;
                case 'range':
                    await this.splitRange(pdfDoc);
                    break;
                case 'split':
                    await this.splitEvery(pdfDoc, pageCount);
                    break;
            }
            
            window.toolHubApp.showToast('PDF dividido com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao dividir PDF:', error);
            window.toolHubApp.showToast('Erro ao dividir PDF', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async splitIntoPages(pdfDoc, pageCount) {
        for (let i = 0; i < pageCount; i++) {
            const newPdf = await PDFLib.PDFDocument.create();
            const [copiedPage] = await newPdf.copyPages(pdfDoc, [i]);
            newPdf.addPage(copiedPage);
            
            const pdfBytes = await newPdf.save();
            const fileName = `pagina_${i + 1}.pdf`;
            
            setTimeout(() => {
                this.downloadFile(pdfBytes, fileName, 'application/pdf');
            }, i * 100);
        }
    }

    async splitRange(pdfDoc) {
        const startPage = parseInt(document.getElementById('startPage').value) - 1;
        const endPage = parseInt(document.getElementById('endPage').value) - 1;
        
        const newPdf = await PDFLib.PDFDocument.create();
        const pageIndices = [];
        for (let i = startPage; i <= endPage; i++) {
            pageIndices.push(i);
        }
        
        const copiedPages = await newPdf.copyPages(pdfDoc, pageIndices);
        copiedPages.forEach(page => newPdf.addPage(page));
        
        const pdfBytes = await newPdf.save();
        this.downloadFile(pdfBytes, `paginas_${startPage + 1}_a_${endPage + 1}.pdf`, 'application/pdf');
    }

    async splitEvery(pdfDoc, pageCount) {
        const splitEvery = parseInt(document.getElementById('splitEvery').value);
        let partNumber = 1;
        
        for (let i = 0; i < pageCount; i += splitEvery) {
            const newPdf = await PDFLib.PDFDocument.create();
            const pageIndices = [];
            
            for (let j = i; j < Math.min(i + splitEvery, pageCount); j++) {
                pageIndices.push(j);
            }
            
            const copiedPages = await newPdf.copyPages(pdfDoc, pageIndices);
            copiedPages.forEach(page => newPdf.addPage(page));
            
            const pdfBytes = await newPdf.save();
            const fileName = `parte_${partNumber}.pdf`;
            
            setTimeout(() => {
                this.downloadFile(pdfBytes, fileName, 'application/pdf');
            }, (partNumber - 1) * 100);
            
            partNumber++;
        }
    }

    async rotatePdf() {
        if (!this.currentRotateFile || this.selectedRotation === undefined) return;
        
        this.showProcessing(true, 'Rotacionando PDF...');
        
        try {
            const arrayBuffer = await this.currentRotateFile.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            const pageCount = pdfDoc.getPageCount();
            const pagesOption = document.getElementById('rotatePagesOption').value;
            
            const pages = pdfDoc.getPages();
            const pagesToRotate = this.getPagesToRotate(pagesOption, pageCount);
            
            pagesToRotate.forEach(pageIndex => {
                if (pageIndex < pages.length) {
                    pages[pageIndex].setRotation(PDFLib.degrees(this.selectedRotation));
                }
            });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_rotacionado.pdf', 'application/pdf');
            window.toolHubApp.showToast('PDF rotacionado com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao rotacionar PDF:', error);
            window.toolHubApp.showToast('Erro ao rotacionar PDF', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    getPagesToRotate(option, pageCount) {
        switch (option) {
            case 'all':
                return Array.from({length: pageCount}, (_, i) => i);
            case 'odd':
                return Array.from({length: pageCount}, (_, i) => i).filter(i => (i + 1) % 2 === 1);
            case 'even':
                return Array.from({length: pageCount}, (_, i) => i).filter(i => (i + 1) % 2 === 0);
            case 'range':
                const start = parseInt(document.getElementById('rotateStartPage').value) - 1;
                const end = parseInt(document.getElementById('rotateEndPage').value) - 1;
                const pages = [];
                for (let i = start; i <= end; i++) {
                    pages.push(i);
                }
                return pages;
            default:
                return [];
        }
    }

    async compressPdf() {
        if (!this.currentCompressFile) return;
        
        this.showProcessing(true, 'Compactando PDF...');
        
        try {
            const arrayBuffer = await this.currentCompressFile.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            // Compressão básica - remove metadados desnecessários
            pdfDoc.setTitle('');
            pdfDoc.setAuthor('');
            pdfDoc.setSubject('');
            pdfDoc.setCreator('');
            pdfDoc.setProducer('');
            
            const pdfBytes = await pdfDoc.save({
                useObjectStreams: false,
                addDefaultPage: false
            });
            
            this.compressedPdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
            
            const originalSize = this.currentCompressFile.size;
            const newSize = this.compressedPdfBlob.size;
            const savings = ((originalSize - newSize) / originalSize * 100).toFixed(1);
            
            document.getElementById('compressedPdfSize').textContent = this.formatFileSize(newSize);
            document.getElementById('compressionSavings').textContent = `${savings}%`;
            document.getElementById('compressResult').style.display = 'block';
            
            window.toolHubApp.showToast('PDF compactado com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao compactar PDF:', error);
            window.toolHubApp.showToast('Erro ao compactar PDF', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async createBlankPdf() {
        const numPages = parseInt(document.getElementById('newPdfPages').value);
        const pageSizeOption = document.getElementById('pageSize').value;
        
        if (numPages < 1) {
            window.toolHubApp.showToast('Número de páginas deve ser maior que 0', 'error');
            return;
        }

        this.showProcessing(true, 'Criando PDF...');
        
        try {
            const pdfDoc = await PDFLib.PDFDocument.create();
            
            // Definir tamanhos de página
            const pageSizes = {
                'A4': PDFLib.PageSizes.A4,
                'Letter': PDFLib.PageSizes.Letter,
                'Legal': PDFLib.PageSizes.Legal,
                'A3': PDFLib.PageSizes.A3,
                'A5': PDFLib.PageSizes.A5
            };
            
            const pageSize = pageSizes[pageSizeOption] || PDFLib.PageSizes.A4;
            
            // Adicionar páginas
            for (let i = 0; i < numPages; i++) {
                pdfDoc.addPage(pageSize);
            }
            
            // Adicionar metadados
            pdfDoc.setTitle('Documento PDF');
            pdfDoc.setAuthor('ToolHub');
            pdfDoc.setSubject('PDF criado com ToolHub');
            pdfDoc.setCreator('ToolHub Web Tools');
            pdfDoc.setProducer('pdf-lib');
            pdfDoc.setCreationDate(new Date());
            pdfDoc.setModificationDate(new Date());
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, `documento_${numPages}_paginas.pdf`, 'application/pdf');
            window.toolHubApp.showToast(`PDF com ${numPages} página(s) criado com sucesso!`, 'success');
        } catch (error) {
            console.error('Erro ao criar PDF:', error);
            window.toolHubApp.showToast('Erro ao criar PDF', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    downloadFile(data, filename, mimeType) {
        const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showProcessing(show, message = 'Processando PDF...') {
        const processing = document.getElementById('pdfProcessing');
        const processingMessage = document.getElementById('processingMessage');
        if (processing) {
            processing.style.display = show ? 'block' : 'none';
            if (processingMessage) {
                processingMessage.textContent = message;
            }
        }
    }

    // ===== NOVOS MÉTODOS PDF =====

    async copyPagesBetweenPdfs() {
        const sourcePdf = document.getElementById('copySourcePdf').files[0];
        const destPdf = document.getElementById('copyDestPdf').files[0];
        const pagesInput = document.getElementById('pagesToCopy').value;

        if (!sourcePdf || !destPdf) return;

        this.showProcessing(true, 'Copiando páginas...');
        
        try {
            const sourceArray = await sourcePdf.arrayBuffer();
            const destArray = await destPdf.arrayBuffer();
            
            const sourcePdfDoc = await PDFLib.PDFDocument.load(sourceArray);
            const destPdfDoc = await PDFLib.PDFDocument.load(destArray);
            
            const pageIndices = this.parsePageRange(pagesInput, sourcePdfDoc.getPageCount());
            const copiedPages = await destPdfDoc.copyPages(sourcePdfDoc, pageIndices);
            
            copiedPages.forEach(page => destPdfDoc.addPage(page));
            
            const pdfBytes = await destPdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_paginas_copiadas.pdf', 'application/pdf');
            window.toolHubApp.showToast('Páginas copiadas com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao copiar páginas:', error);
            window.toolHubApp.showToast('Erro ao copiar páginas', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async addPagesToPdf() {
        if (!this.currentAddPagesPdf) return;

        const numPages = parseInt(document.getElementById('numPagesToAdd').value);
        const position = document.getElementById('addPagesPosition').value;
        const customIndex = parseInt(document.getElementById('addPagesIndex').value) - 1;

        this.showProcessing(true, 'Adicionando páginas...');
        
        try {
            const arrayBuffer = await this.currentAddPagesPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            const pageSize = PDFLib.PageSizes.A4;
            
            for (let i = 0; i < numPages; i++) {
                if (position === 'start') {
                    pdfDoc.insertPage(0, pageSize);
                } else if (position === 'custom' && customIndex >= 0) {
                    pdfDoc.insertPage(customIndex, pageSize);
                } else {
                    pdfDoc.addPage(pageSize);
                }
            }
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_paginas_adicionadas.pdf', 'application/pdf');
            window.toolHubApp.showToast(`${numPages} página(s) adicionada(s)!`, 'success');
        } catch (error) {
            console.error('Erro ao adicionar páginas:', error);
            window.toolHubApp.showToast('Erro ao adicionar páginas', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async insertPagesIntoPdf() {
        if (!this.currentInsertMainPdf || !this.currentInsertSourcePdf) return;

        const insertIndex = parseInt(document.getElementById('insertAtIndex').value) || 0;

        this.showProcessing(true, 'Inserindo páginas...');
        
        try {
            const mainArray = await this.currentInsertMainPdf.arrayBuffer();
            const sourceArray = await this.currentInsertSourcePdf.arrayBuffer();
            
            const mainPdf = await PDFLib.PDFDocument.load(mainArray);
            const sourcePdf = await PDFLib.PDFDocument.load(sourceArray);
            
            const pageIndices = sourcePdf.getPageIndices();
            const copiedPages = await mainPdf.copyPages(sourcePdf, pageIndices);
            
            copiedPages.forEach((page, idx) => {
                mainPdf.insertPage(insertIndex + idx, page);
            });
            
            const pdfBytes = await mainPdf.save();
            this.downloadFile(pdfBytes, 'pdf_com_paginas_inseridas.pdf', 'application/pdf');
            window.toolHubApp.showToast('Páginas inseridas com sucesso!', 'success');
        } catch (error) {
            console.error('Erro ao inserir páginas:', error);
            window.toolHubApp.showToast('Erro ao inserir páginas', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async removePagesFromPdf() {
        if (!this.currentRemovePagesPdf) return;

        const pagesInput = document.getElementById('pagesToRemove').value;

        this.showProcessing(true, 'Removendo páginas...');
        
        try {
            const arrayBuffer = await this.currentRemovePagesPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            const pageIndices = this.parsePageRange(pagesInput, pdfDoc.getPageCount());
            const sortedIndices = pageIndices.sort((a, b) => b - a); // Remove de trás pra frente
            
            sortedIndices.forEach(index => {
                pdfDoc.removePage(index);
            });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_paginas_removidas.pdf', 'application/pdf');
            window.toolHubApp.showToast(`${sortedIndices.length} página(s) removida(s)!`, 'success');
        } catch (error) {
            console.error('Erro ao remover páginas:', error);
            window.toolHubApp.showToast('Erro ao remover páginas', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async drawTextOnPdf() {
        if (!this.currentDrawTextPdf) return;

        const text = document.getElementById('textToDraw').value;
        if (!text.trim()) {
            window.toolHubApp.showToast('Digite um texto', 'error');
            return;
        }

        this.showProcessing(true, 'Desenhando texto...');
        
        try {
            const arrayBuffer = await this.currentDrawTextPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            const fontSize = parseInt(document.getElementById('textSize').value);
            const colorOption = document.getElementById('textColorDraw').value;
            const x = parseInt(document.getElementById('textX').value);
            const y = parseInt(document.getElementById('textY').value);
            const fontName = document.getElementById('textFont').value;
            
            const font = await pdfDoc.embedFont(PDFLib.StandardFonts[fontName] || PDFLib.StandardFonts.Helvetica);
            
            const colorMap = {
                'black': PDFLib.rgb(0, 0, 0),
                'red': PDFLib.rgb(1, 0, 0),
                'blue': PDFLib.rgb(0, 0, 1),
                'green': PDFLib.rgb(0, 0.5, 0)
            };
            
            const pages = pdfDoc.getPages();
            const firstPage = pages[0];
            
            firstPage.drawText(text, {
                x, y, size: fontSize,
                font,
                color: colorMap[colorOption] || PDFLib.rgb(0, 0, 0)
            });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_texto.pdf', 'application/pdf');
            window.toolHubApp.showToast('Texto desenhado!', 'success');
        } catch (error) {
            console.error('Erro ao desenhar texto:', error);
            window.toolHubApp.showToast('Erro ao desenhar texto', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async drawImageOnPdf() {
        if (!this.currentDrawImagePdf || !this.currentImageToEmbed) return;

        this.showProcessing(true, 'Desenhando imagem...');
        
        try {
            const pdfArray = await this.currentDrawImagePdf.arrayBuffer();
            const imageArray = await this.currentImageToEmbed.arrayBuffer();
            
            const pdfDoc = await PDFLib.PDFDocument.load(pdfArray);
            
            const imageType = this.currentImageToEmbed.type;
            let image;
            
            if (imageType === 'image/png') {
                image = await pdfDoc.embedPng(imageArray);
            } else if (imageType === 'image/jpeg' || imageType === 'image/jpg') {
                image = await pdfDoc.embedJpg(imageArray);
            } else {
                throw new Error('Formato de imagem não suportado. Use PNG ou JPEG.');
            }
            
            const x = parseInt(document.getElementById('imageX').value);
            const y = parseInt(document.getElementById('imageY').value);
            const width = parseInt(document.getElementById('imageWidth').value);
            const height = parseInt(document.getElementById('imageHeight').value);
            
            const pages = pdfDoc.getPages();
            const firstPage = pages[0];
            
            firstPage.drawImage(image, { x, y, width, height });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_imagem.pdf', 'application/pdf');
            window.toolHubApp.showToast('Imagem desenhada!', 'success');
        } catch (error) {
            console.error('Erro ao desenhar imagem:', error);
            window.toolHubApp.showToast(error.message || 'Erro ao desenhar imagem', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async drawPdfPageOnPdf() {
        if (!this.currentDrawPageDestPdf || !this.currentDrawPageSourcePdf) return;

        this.showProcessing(true, 'Desenhando página PDF...');
        
        try {
            const destArray = await this.currentDrawPageDestPdf.arrayBuffer();
            const sourceArray = await this.currentDrawPageSourcePdf.arrayBuffer();
            
            const destPdf = await PDFLib.PDFDocument.load(destArray);
            const sourcePdf = await PDFLib.PDFDocument.load(sourceArray);
            
            const pageIndex = parseInt(document.getElementById('pageIndexToDraw').value) - 1;
            const x = parseInt(document.getElementById('drawPageX').value);
            const y = parseInt(document.getElementById('drawPageY').value);
            
            const [embeddedPage] = await destPdf.embedPdf(sourcePdf, [pageIndex]);
            
            const pages = destPdf.getPages();
            const firstPage = pages[0];
            
            firstPage.drawPage(embeddedPage, { x, y });
            
            const pdfBytes = await destPdf.save();
            this.downloadFile(pdfBytes, 'pdf_com_pagina_desenhada.pdf', 'application/pdf');
            window.toolHubApp.showToast('Página PDF desenhada!', 'success');
        } catch (error) {
            console.error('Erro ao desenhar página:', error);
            window.toolHubApp.showToast('Erro ao desenhar página', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async drawShapesOnPdf() {
        if (!this.currentDrawShapesPdf) return;

        this.showProcessing(true, 'Desenhando forma...');
        
        try {
            const arrayBuffer = await this.currentDrawShapesPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            const shapeType = document.getElementById('shapeType').value;
            const x = parseInt(document.getElementById('shapeX').value);
            const y = parseInt(document.getElementById('shapeY').value);
            const width = parseInt(document.getElementById('shapeWidth').value);
            const height = parseInt(document.getElementById('shapeHeight').value);
            const colorOption = document.getElementById('shapeColor').value;
            
            const colorMap = {
                'black': PDFLib.rgb(0, 0, 0),
                'red': PDFLib.rgb(1, 0, 0),
                'blue': PDFLib.rgb(0, 0, 1),
                'green': PDFLib.rgb(0, 0.5, 0)
            };
            const color = colorMap[colorOption];
            
            const pages = pdfDoc.getPages();
            const page = pages[0];
            
            switch (shapeType) {
                case 'rectangle':
                    page.drawRectangle({ x, y, width, height, color });
                    break;
                case 'square':
                    const size = Math.min(width, height);
                    page.drawSquare({ x, y, size, color });
                    break;
                case 'circle':
                    page.drawCircle({ x: x + width/2, y: y + width/2, size: width/2, color });
                    break;
                case 'ellipse':
                    page.drawEllipse({ x: x + width/2, y: y + height/2, xScale: width/2, yScale: height/2, color });
                    break;
                case 'line':
                    page.drawLine({ start: { x, y }, end: { x: x + width, y: y + height }, color, thickness: 2 });
                    break;
            }
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_forma.pdf', 'application/pdf');
            window.toolHubApp.showToast('Forma desenhada!', 'success');
        } catch (error) {
            console.error('Erro ao desenhar forma:', error);
            window.toolHubApp.showToast('Erro ao desenhar forma', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async drawSvgPathOnPdf() {
        if (!this.currentDrawSvgPdf) return;

        const svgPath = document.getElementById('svgPath').value;
        if (!svgPath.trim()) {
            window.toolHubApp.showToast('Digite um SVG path', 'error');
            return;
        }

        this.showProcessing(true, 'Desenhando SVG...');
        
        try {
            const arrayBuffer = await this.currentDrawSvgPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            const x = parseInt(document.getElementById('svgX').value);
            const y = parseInt(document.getElementById('svgY').value);
            const colorOption = document.getElementById('svgColor').value;
            
            const colorMap = {
                'black': PDFLib.rgb(0, 0, 0),
                'red': PDFLib.rgb(1, 0, 0),
                'blue': PDFLib.rgb(0, 0, 1),
                'green': PDFLib.rgb(0, 0.5, 0)
            };
            
            const pages = pdfDoc.getPages();
            const page = pages[0];
            
            page.moveTo(x, y);
            page.drawSvgPath(svgPath, { color: colorMap[colorOption] });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_svg.pdf', 'application/pdf');
            window.toolHubApp.showToast('SVG desenhado!', 'success');
        } catch (error) {
            console.error('Erro ao desenhar SVG:', error);
            window.toolHubApp.showToast('Erro ao desenhar SVG', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async measureText() {
        const text = document.getElementById('textToMeasure').value;
        if (!text.trim()) {
            window.toolHubApp.showToast('Digite um texto', 'error');
            return;
        }

        try {
            const fontSize = parseInt(document.getElementById('measureFontSize').value);
            const fontName = document.getElementById('measureFont').value;
            
            const pdfDoc = await PDFLib.PDFDocument.create();
            const font = await pdfDoc.embedFont(PDFLib.StandardFonts[fontName] || PDFLib.StandardFonts.Helvetica);
            
            const textWidth = font.widthOfTextAtSize(text, fontSize);
            const textHeight = font.heightAtSize(fontSize);
            
            document.getElementById('textWidth').textContent = textWidth.toFixed(2);
            document.getElementById('textHeight').textContent = textHeight.toFixed(2);
            document.getElementById('textMeasurements').style.display = 'block';
            
            window.toolHubApp.showToast('Texto medido!', 'success');
        } catch (error) {
            console.error('Erro ao medir texto:', error);
            window.toolHubApp.showToast('Erro ao medir texto', 'error');
        }
    }

    async createFormField() {
        const fieldName = document.getElementById('fieldName').value;
        const fieldType = document.getElementById('fieldType').value;
        const x = parseInt(document.getElementById('fieldX').value);
        const y = parseInt(document.getElementById('fieldY').value);

        if (!fieldName.trim()) {
            window.toolHubApp.showToast('Digite um nome para o campo', 'error');
            return;
        }

        this.showProcessing(true, 'Criando formulário...');
        
        try {
            let pdfDoc;
            
            if (this.currentCreateFormPdf) {
                const arrayBuffer = await this.currentCreateFormPdf.arrayBuffer();
                pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            } else {
                pdfDoc = await PDFLib.PDFDocument.create();
                pdfDoc.addPage(PDFLib.PageSizes.A4);
            }
            
            const form = pdfDoc.getForm();
            const pages = pdfDoc.getPages();
            const page = pages[0];
            
            switch (fieldType) {
                case 'text':
                    const textField = form.createTextField(fieldName);
                    textField.addToPage(page, { x, y, width: 200, height: 30 });
                    break;
                case 'checkbox':
                    const checkbox = form.createCheckBox(fieldName);
                    checkbox.addToPage(page, { x, y, width: 20, height: 20 });
                    break;
                case 'radio':
                    const radioGroup = form.createRadioGroup(fieldName);
                    radioGroup.addOptionToPage(fieldName + '_opt', page, { x, y, width: 20, height: 20 });
                    break;
                case 'dropdown':
                    const dropdown = form.createDropdown(fieldName);
                    dropdown.addToPage(page, { x, y, width: 200, height: 30 });
                    dropdown.addOptions(['Opção 1', 'Opção 2', 'Opção 3']);
                    break;
            }
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'formulario.pdf', 'application/pdf');
            window.toolHubApp.showToast('Campo adicionado!', 'success');
        } catch (error) {
            console.error('Erro ao criar campo:', error);
            window.toolHubApp.showToast('Erro ao criar campo', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async analyzeFormFields(file) {
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            const form = pdfDoc.getForm();
            const fields = form.getFields();
            
            const container = document.getElementById('fillFormFields');
            container.innerHTML = '<strong>Campos encontrados:</strong><br>';
            
            fields.forEach(field => {
                const name = field.getName();
                container.innerHTML += `<input type="text" class="form-input" style="margin-top: 0.5rem;" placeholder="${name}" data-field-name="${name}"><br>`;
            });
            
            container.style.display = 'block';
            this.currentFillFormPdf = file;
            this.currentFormFields = fields;
        } catch (error) {
            console.error('Erro ao analisar formulário:', error);
            window.toolHubApp.showToast('Erro ao analisar formulário', 'error');
        }
    }

    async fillFormFields() {
        if (!this.currentFillFormPdf) return;

        this.showProcessing(true, 'Preenchendo formulário...');
        
        try {
            const arrayBuffer = await this.currentFillFormPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            const form = pdfDoc.getForm();
            
            const inputs = document.querySelectorAll('#fillFormFields input[data-field-name]');
            inputs.forEach(input => {
                const fieldName = input.dataset.fieldName;
                const value = input.value;
                
                if (value) {
                    try {
                        const field = form.getTextField(fieldName);
                        field.setText(value);
                    } catch (e) {
                        console.log(`Campo ${fieldName} não é texto`);
                    }
                }
            });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'formulario_preenchido.pdf', 'application/pdf');
            window.toolHubApp.showToast('Formulário preenchido!', 'success');
        } catch (error) {
            console.error('Erro ao preencher formulário:', error);
            window.toolHubApp.showToast('Erro ao preencher formulário', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async flattenForm() {
        if (!this.currentFlattenFormPdf) return;

        this.showProcessing(true, 'Achatando formulário...');
        
        try {
            const arrayBuffer = await this.currentFlattenFormPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            const form = pdfDoc.getForm();
            
            form.flatten();
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'formulario_achatado.pdf', 'application/pdf');
            window.toolHubApp.showToast('Formulário achatado!', 'success');
        } catch (error) {
            console.error('Erro ao achatar formulário:', error);
            window.toolHubApp.showToast('Erro ao achatar formulário', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async readMetadata(file) {
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            document.getElementById('metaTitle').textContent = pdfDoc.getTitle() || 'Não especificado';
            document.getElementById('metaAuthor').textContent = pdfDoc.getAuthor() || 'Não especificado';
            document.getElementById('metaSubject').textContent = pdfDoc.getSubject() || 'Não especificado';
            document.getElementById('metaCreator').textContent = pdfDoc.getCreator() || 'Não especificado';
            document.getElementById('metaProducer').textContent = pdfDoc.getProducer() || 'Não especificado';
            
            const created = pdfDoc.getCreationDate();
            const modified = pdfDoc.getModificationDate();
            
            document.getElementById('metaCreated').textContent = created ? created.toLocaleDateString('pt-BR') : 'Não especificado';
            document.getElementById('metaModified').textContent = modified ? modified.toLocaleDateString('pt-BR') : 'Não especificado';
            
            document.getElementById('metadataDisplay').style.display = 'block';
            window.toolHubApp.showToast('Metadados lidos!', 'success');
        } catch (error) {
            console.error('Erro ao ler metadados:', error);
            window.toolHubApp.showToast('Erro ao ler metadados', 'error');
        }
    }

    async setMetadata() {
        if (!this.currentSetMetaPdf) return;

        this.showProcessing(true, 'Definindo metadados...');
        
        try {
            const arrayBuffer = await this.currentSetMetaPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            const title = document.getElementById('setTitle').value;
            const author = document.getElementById('setAuthor').value;
            const subject = document.getElementById('setSubject').value;
            const creator = document.getElementById('setCreator').value;
            const producer = document.getElementById('setProducer').value;
            
            if (title) pdfDoc.setTitle(title);
            if (author) pdfDoc.setAuthor(author);
            if (subject) pdfDoc.setSubject(subject);
            if (creator) pdfDoc.setCreator(creator);
            if (producer) pdfDoc.setProducer(producer);
            
            pdfDoc.setModificationDate(new Date());
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_metadados.pdf', 'application/pdf');
            window.toolHubApp.showToast('Metadados salvos!', 'success');
        } catch (error) {
            console.error('Erro ao definir metadados:', error);
            window.toolHubApp.showToast('Erro ao definir metadados', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async setViewerPreferences() {
        if (!this.currentViewerPrefPdf) return;

        this.showProcessing(true, 'Definindo preferências...');
        
        try {
            const arrayBuffer = await this.currentViewerPrefPdf.arrayBuffer();
            const pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer);
            
            const catalog = pdfDoc.catalog;
            const viewerPrefs = catalog.getOrCreateViewerPreferences();
            
            if (document.getElementById('hideToolbar').checked) {
                viewerPrefs.setHideToolbar(true);
            }
            if (document.getElementById('hideMenubar').checked) {
                viewerPrefs.setHideMenubar(true);
            }
            if (document.getElementById('hideWindowUI').checked) {
                viewerPrefs.setHideWindowUI(true);
            }
            if (document.getElementById('fitWindow').checked) {
                viewerPrefs.setFitWindow(true);
            }
            if (document.getElementById('centerWindow').checked) {
                viewerPrefs.setCenterWindow(true);
            }
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_preferencias.pdf', 'application/pdf');
            window.toolHubApp.showToast('Preferências salvas!', 'success');
        } catch (error) {
            console.error('Erro ao definir preferências:', error);
            window.toolHubApp.showToast('Erro ao definir preferências', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async addAttachmentToPdf() {
        if (!this.currentAttachPdf || !this.currentFileToAttach) return;

        this.showProcessing(true, 'Adicionando anexo...');
        
        try {
            const pdfArray = await this.currentAttachPdf.arrayBuffer();
            const fileArray = await this.currentFileToAttach.arrayBuffer();
            
            const pdfDoc = await PDFLib.PDFDocument.load(pdfArray);
            
            const attachmentName = document.getElementById('attachmentName').value || this.currentFileToAttach.name;
            
            await pdfDoc.attach(fileArray, attachmentName, {
                mimeType: this.currentFileToAttach.type,
                description: `Arquivo anexado: ${attachmentName}`,
                creationDate: new Date(),
                modificationDate: new Date()
            });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_anexo.pdf', 'application/pdf');
            window.toolHubApp.showToast('Anexo adicionado!', 'success');
        } catch (error) {
            console.error('Erro ao adicionar anexo:', error);
            window.toolHubApp.showToast('Erro ao adicionar anexo', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    async embedCustomFont() {
        if (!this.currentEmbedFontPdf || !this.currentFontFile) return;

        const text = document.getElementById('textWithFont').value;
        if (!text.trim()) {
            window.toolHubApp.showToast('Digite um texto', 'error');
            return;
        }

        this.showProcessing(true, 'Embarcando fonte...');
        
        try {
            const pdfArray = await this.currentEmbedFontPdf.arrayBuffer();
            const fontArray = await this.currentFontFile.arrayBuffer();
            
            const pdfDoc = await PDFLib.PDFDocument.load(pdfArray);
            const customFont = await pdfDoc.embedFont(fontArray);
            
            const x = parseInt(document.getElementById('fontX').value);
            const y = parseInt(document.getElementById('fontY').value);
            const fontSize = parseInt(document.getElementById('fontSize').value);
            
            const pages = pdfDoc.getPages();
            const page = pages[0];
            
            page.drawText(text, {
                x, y,
                size: fontSize,
                font: customFont,
                color: PDFLib.rgb(0, 0, 0)
            });
            
            const pdfBytes = await pdfDoc.save();
            this.downloadFile(pdfBytes, 'pdf_com_fonte_customizada.pdf', 'application/pdf');
            window.toolHubApp.showToast('Fonte customizada aplicada!', 'success');
        } catch (error) {
            console.error('Erro ao embarcar fonte:', error);
            window.toolHubApp.showToast('Erro ao embarcar fonte', 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    // Helper: Parse page range string (ex: "1,3,5-7" => [0,2,4,5,6])
    parsePageRange(rangeStr, maxPages) {
        const indices = [];
        const parts = rangeStr.split(',').map(s => s.trim());
        
        parts.forEach(part => {
            if (part.includes('-')) {
                const [start, end] = part.split('-').map(n => parseInt(n.trim()));
                for (let i = start; i <= end && i <= maxPages; i++) {
                    indices.push(i - 1); // Convert to 0-based
                }
            } else {
                const page = parseInt(part);
                if (page >= 1 && page <= maxPages) {
                    indices.push(page - 1);
                }
            }
        });
        
        return [...new Set(indices)].sort((a, b) => a - b);
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // YouTube Downloader
    loadYouTubeDownloader(contentElement) {
        contentElement.innerHTML = `
            <div class="youtube-downloader">
                <div class="youtube-header">
                    <h3>📺 YouTube Downloader</h3>
                    <p>Baixe vídeos do YouTube em diferentes formatos e qualidades</p>
                </div>
                
                <div class="youtube-form">
                    <div class="form-group">
                        <label for="youtubeUrl">URL do YouTube:</label>
                        <div class="input-group">
                            <input type="url" id="youtubeUrl" placeholder="https://www.youtube.com/watch?v=..." class="form-input">
                            <button id="analyzeUrl" class="btn btn-primary">
                                <span class="icon">🔍</span>
                                Analisar
                            </button>
                        </div>
                    </div>
                    
                    <div id="videoInfo" class="video-info" style="display: none;">
                        <div class="video-preview">
                            <img id="videoThumbnail" src="" alt="Thumbnail" class="video-thumbnail">
                            <div class="video-details">
                                <h4 id="videoTitle">Título do vídeo</h4>
                                <p id="videoDuration">Duração: --:--</p>
                                <p id="videoChannel">Canal: --</p>
                            </div>
                        </div>
                        
                        <div class="download-options">
                            <h4>Opções de Download:</h4>
                            <div class="format-options">
                                <div class="format-group">
                                    <label>Formato:</label>
                                    <select id="downloadFormat" class="form-select">
                                        <option value="mp4">MP4 (Vídeo)</option>
                                        <option value="mp3">MP3 (Áudio)</option>
                                        <option value="webm">WebM</option>
                                        <option value="avi">AVI</option>
                                    </select>
                                </div>
                                
                                <div class="format-group">
                                    <label>Qualidade:</label>
                                    <select id="downloadQuality" class="form-select">
                                        <option value="best">Melhor Qualidade</option>
                                        <option value="720p">720p HD</option>
                                        <option value="480p">480p</option>
                                        <option value="360p">360p</option>
                                        <option value="worst">Menor Qualidade</option>
                                    </select>
                                </div>
                            </div>
                            
                            <button id="downloadVideo" class="btn btn-success btn-large">
                                <span class="icon">⬇️</span>
                                Baixar Vídeo
                            </button>
                        </div>
                    </div>
                    
                    <div id="downloadProgress" class="download-progress" style="display: none;">
                        <div class="progress-bar">
                            <div id="progressFill" class="progress-fill"></div>
                        </div>
                        <p id="progressText">Preparando download...</p>
                    </div>
                </div>
                
                <div class="youtube-help">
                    <h4>💡 Como usar:</h4>
                    <ol>
                        <li>Cole a URL do vídeo do YouTube no campo acima</li>
                        <li>Clique em "Analisar" para obter informações do vídeo</li>
                        <li>Escolha o formato e qualidade desejados</li>
                        <li>Clique em "Baixar Vídeo" para iniciar o download</li>
                    </ol>
                    
                    <div class="youtube-limitations">
                        <h4>⚠️ Limitações:</h4>
                        <ul>
                            <li>Vídeos protegidos por direitos autorais não podem ser baixados</li>
                            <li>Alguns vídeos podem ter restrições de download</li>
                            <li>O download depende da disponibilidade do servidor</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        this.setupYouTubeDownloaderEvents();
    }

    setupYouTubeDownloaderEvents() {
        const analyzeBtn = document.getElementById('analyzeUrl');
        const downloadBtn = document.getElementById('downloadVideo');
        
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => this.analyzeYouTubeUrl());
        }
        
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => this.downloadYouTubeVideo());
        }
        
        // Allow Enter key to analyze
        const urlInput = document.getElementById('youtubeUrl');
        if (urlInput) {
            urlInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.analyzeYouTubeUrl();
                }
            });
        }
    }

    async analyzeYouTubeUrl() {
        const urlInput = document.getElementById('youtubeUrl');
        const url = urlInput.value.trim();
        
        if (!url) {
            window.toolHubApp.showToast('Digite uma URL do YouTube', 'error');
            return;
        }
        
        if (!this.isValidYouTubeUrl(url)) {
            window.toolHubApp.showToast('URL inválida do YouTube', 'error');
            return;
        }
        
        this.showProcessing(true, 'Analisando vídeo...');
        
        try {
            console.log('Analisando URL:', url);
            
            // Primeiro, testar se a API está funcionando
            console.log('Testando conectividade com API...');
            const debugResponse = await fetch('/api/youtube/debug.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ test: 'debug' })
            });
            
            if (debugResponse.ok) {
                const debugData = await debugResponse.json();
                console.log('Debug API funcionando:', debugData);
            } else {
                console.warn('Debug API não funcionou:', debugResponse.status);
            }
            
            // Agora tentar a análise real
            const response = await fetch('/api/youtube/info.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ url: url })
            });
            
            console.log('Resposta recebida:', response.status, response.statusText);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({ error: 'Erro desconhecido' }));
                throw new Error(errorData.error || `Erro HTTP ${response.status}: ${response.statusText}`);
            }
            
            const videoInfo = await response.json();
            console.log('Informações do vídeo:', videoInfo);
            
            if (videoInfo.error) {
                throw new Error(videoInfo.error);
            }
            
            this.displayVideoInfo(videoInfo);
            window.toolHubApp.showToast('Vídeo analisado com sucesso!', 'success');
            
        } catch (error) {
            console.error('Erro ao analisar URL:', error);
            window.toolHubApp.showToast('Erro ao analisar vídeo: ' + error.message, 'error');
        } finally {
            this.showProcessing(false);
        }
    }

    isValidYouTubeUrl(url) {
        const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/;
        return youtubeRegex.test(url);
    }

    displayVideoInfo(videoInfo) {
        const videoInfoDiv = document.getElementById('videoInfo');
        const thumbnailImg = document.getElementById('videoThumbnail');
        const titleElement = document.getElementById('videoTitle');
        const durationElement = document.getElementById('videoDuration');
        const channelElement = document.getElementById('videoChannel');
        
        if (thumbnailImg) thumbnailImg.src = videoInfo.thumbnail || '';
        if (titleElement) titleElement.textContent = videoInfo.title || 'Título não disponível';
        if (durationElement) durationElement.textContent = `Duração: ${videoInfo.duration || '--:--'}`;
        if (channelElement) channelElement.textContent = `Canal: ${videoInfo.channel || 'Desconhecido'}`;
        
        videoInfoDiv.style.display = 'block';
        
        // Store video info for download
        this.currentVideoInfo = videoInfo;
    }

    async downloadYouTubeVideo() {
        if (!this.currentVideoInfo) {
            window.toolHubApp.showToast('Analise um vídeo primeiro', 'error');
            return;
        }
        
        const format = document.getElementById('downloadFormat').value;
        const quality = document.getElementById('downloadQuality').value;
        
        this.showDownloadProgress(true);
        
        try {
            const response = await fetch('/api/youtube/download', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    url: document.getElementById('youtubeUrl').value,
                    format: format,
                    quality: quality
                })
            });
            
            if (!response.ok) {
                throw new Error('Erro ao iniciar download');
            }
            
            // Handle streaming response for progress
            const reader = response.body.getReader();
            const contentLength = response.headers.get('Content-Length');
            let receivedLength = 0;
            
            const chunks = [];
            while (true) {
                const { done, value } = await reader.read();
                
                if (done) break;
                
                chunks.push(value);
                receivedLength += value.length;
                
                if (contentLength) {
                    const progress = (receivedLength / contentLength) * 100;
                    this.updateDownloadProgress(progress, `Baixando... ${Math.round(progress)}%`);
                }
            }
            
            // Create blob and download
            const blob = new Blob(chunks);
            const fileName = `${this.currentVideoInfo.title || 'video'}.${format}`;
            this.downloadFile(blob, fileName, blob.type);
            
            window.toolHubApp.showToast('Download concluído!', 'success');
            
        } catch (error) {
            console.error('Erro no download:', error);
            window.toolHubApp.showToast('Erro no download: ' + error.message, 'error');
        } finally {
            this.showDownloadProgress(false);
        }
    }

    showDownloadProgress(show) {
        const progressDiv = document.getElementById('downloadProgress');
        if (progressDiv) {
            progressDiv.style.display = show ? 'block' : 'none';
        }
    }

    updateDownloadProgress(percent, text) {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        if (progressFill) {
            progressFill.style.width = `${percent}%`;
        }
        
        if (progressText) {
            progressText.textContent = text;
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.webToolsManager = new WebToolsManager();
});

