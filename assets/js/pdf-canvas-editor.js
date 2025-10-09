// PDF Canvas Editor - Interface visual para manipulação de PDF
class PDFCanvasEditor {
    constructor() {
        this.currentTool = 'select';
        this.currentColor = '#000000';
        this.currentStrokeWidth = 2;
        this.currentFont = 'Helvetica';
        this.currentFontSize = 12;
        this.currentPenOpacity = 1;
        
        this.canvas = null;
        this.ctx = null;
        this.pdfDoc = null;
        this.currentPage = 0;
        this.totalPages = 0;
        this.scale = 1;
        this.panOffset = { x: 0, y: 0 };
        this.isRendering = false;
        this.pdfjsDoc = null;
        this.pageRenderData = null;
        
        // Estados de desenho
        this.isDrawing = false;
        this.startPos = null;
        this.currentPath = null;
        this.penPath = []; // Array para armazenar pontos da caneta
        
        // Elementos desenhados
        this.elements = [];
        this.selectedElement = null;
        
        // Imagens carregadas
        this.loadedImages = {};
        
        // Drag state
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        
        // Histórico para undo/redo
        this.history = [];
        this.historyIndex = -1;
        
        // Interface
        this.toolbar = null;
        this.colorPicker = null;
        this.propertyPanel = null;
        
        this.init();
    }
    
    init() {
        console.log('PDFCanvasEditor: Iniciando...');
        this.createInterface();
        this.setupEventListeners();
        this.setupCanvas();
        console.log('PDFCanvasEditor: Inicialização completa');
    }
    
    createInterface() {
        console.log('PDFCanvasEditor: Criando interface...');
        const editorContainer = document.getElementById('pdf-canvas-editor');
        if (!editorContainer) {
            console.error('Container pdf-canvas-editor não encontrado!');
            return;
        }
        
        console.log('PDFCanvasEditor: Container encontrado, criando HTML...');
        editorContainer.innerHTML = `
            <div class="pdf-editor-container">
                <!-- Barra de ferramentas melhorada -->
                <div class="pdf-toolbar">
                    <div class="tool-group">
                        <button type="button" class="tool-btn active" data-tool="select" title="Selecionar">
                            <svg width="16" height="16" viewBox="0 0 16 16">
                                <path d="M3 3l10 10M3 13l10-10" stroke="currentColor" stroke-width="2" fill="none"/>
                            </svg>
                        </button>
                        <button type="button" class="tool-btn" data-tool="text" title="Adicionar Texto">
                            <svg width="16" height="16" viewBox="0 0 16 16">
                                <text x="4" y="12" font-family="Arial" font-size="12" fill="currentColor">T</text>
                            </svg>
                        </button>
                        <button type="button" class="tool-btn" data-tool="line" title="Linha">
                            <svg width="16" height="16" viewBox="0 0 16 16">
                                <path d="M2 2l12 12" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </button>
                        <button type="button" class="tool-btn" data-tool="rect" title="Retângulo">
                            <svg width="16" height="16" viewBox="0 0 16 16">
                                <rect x="2" y="2" width="12" height="12" stroke="currentColor" stroke-width="2" fill="none"/>
                            </svg>
                        </button>
                        <button type="button" class="tool-btn" data-tool="circle" title="Círculo">
                            <svg width="16" height="16" viewBox="0 0 16 16">
                                <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2" fill="none"/>
                            </svg>
                        </button>
                        <button type="button" class="tool-btn" data-tool="highlight" title="Marcador">
                            <svg width="16" height="16" viewBox="0 0 16 16">
                                <rect x="2" y="6" width="12" height="3" fill="#ffff00" fill-opacity="0.5"/>
                            </svg>
                        </button>
                        <button type="button" class="tool-btn" data-tool="pen" title="Caneta">
                            ✏️
                        </button>
                    </div>
                    
                    <div class="tool-divider"></div>
                    
                    <div class="tool-group">
                        <input type="color" id="pdf-color-picker" value="#000000" title="Cor">
                        <input type="range" id="pdf-stroke-width" min="1" max="10" value="2" title="Espessura">
                        <input type="range" id="pdf-pen-opacity" min="0.1" max="1" step="0.1" value="1" title="Opacidade da Caneta" style="display: none;">
                        <select id="pdf-font-size">
                            <option value="8">8px</option>
                            <option value="10">10px</option>
                            <option value="12" selected>12px</option>
                            <option value="14">14px</option>
                            <option value="16">16px</option>
                            <option value="18">18px</option>
                            <option value="20">20px</option>
                            <option value="24">24px</option>
                        </select>
                    </div>
                    
                    <div class="tool-divider"></div>
                    
                    <div class="tool-group">
                        <button type="button" class="tool-btn" id="pdf-undo" title="Desfazer (Ctrl+Z)">
                            ↶
                        </button>
                        <button type="button" class="tool-btn" id="pdf-redo" title="Refazer (Ctrl+Y)">
                            ↷
                        </button>
                        <button type="button" class="tool-btn" id="pdf-clear-page" title="Limpar Página">
                            🗑️
                        </button>
                    </div>
                    
                    <div class="tool-divider"></div>
                    
                    <div class="tool-group">
                        <button type="button" class="tool-btn-text" id="pdf-export" title="Exportar PDF">
                            <svg width="14" height="14" viewBox="0 0 16 16">
                                <path d="M8 2v10m0 0l-3-3m3 3l3-3" stroke="currentColor" stroke-width="2" fill="none"/>
                            </svg>
                            Exportar
                        </button>
                    </div>
                </div>
                
                <!-- Canvas container melhorado -->
                <div class="canvas-container">
                    <div class="page-info">
                        <div class="page-info-left">
                            <span class="page-counter">Página <span id="current-page-num">1</span> de <span id="total-pages-num">1</span></span>
                            <div class="zoom-controls">
                                <button type="button" class="zoom-btn" id="zoom-out" title="Diminuir Zoom">-</button>
                                <span class="zoom-level">100%</span>
                                <button type="button" class="zoom-btn" id="zoom-in" title="Aumentar Zoom">+</button>
                            </div>
                        </div>
                        <div class="page-nav">
                            <button type="button" id="prev-page" title="Página Anterior (←)">
                                <svg width="16" height="16" viewBox="0 0 16 16">
                                    <path d="M10 12l-4-4 4-4" stroke="currentColor" stroke-width="2" fill="none"/>
                                </svg>
                                Anterior
                            </button>
                            <input type="number" id="page-jump" min="1" max="1" value="1" title="Ir para página">
                            <button type="button" id="next-page" title="Próxima Página (→)">
                                Próxima
                                <svg width="16" height="16" viewBox="0 0 16 16">
                                    <path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="2" fill="none"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="canvas-wrapper">
                        <canvas id="pdf-canvas"></canvas>
                    </div>
                    <input type="file" id="pdf-image-input" accept="image/*" style="display: none;">
                </div>
                
                <!-- Painel de propriedades melhorado -->
                <div class="property-panel" id="property-panel">
                    <h4>Propriedades do Elemento</h4>
                    <div id="element-properties">
                        <p>Nenhum elemento selecionado</p>
                    </div>
                </div>
            </div>
        `;
        
        console.log('PDFCanvasEditor: HTML criado, configurando elementos...');
        this.setupToolbarElements();
        console.log('PDFCanvasEditor: Interface criada com sucesso');
    }
    
    setupToolbarElements() {
        console.log('PDFCanvasEditor: Configurando elementos da toolbar...');
        
        this.colorPicker = document.getElementById('pdf-color-picker');
        this.strokeWidth = document.getElementById('pdf-stroke-width');
        this.fontSize = document.getElementById('pdf-font-size');
        this.penOpacity = document.getElementById('pdf-pen-opacity');
        this.propertyPanel = document.getElementById('property-panel');
        
        console.log('PDFCanvasEditor: Elementos da toolbar configurados');
        console.log('PDFCanvasEditor: Painel de propriedades:', !!this.propertyPanel);
        
        // Event listeners para ferramentas
        document.querySelectorAll('.tool-btn[data-tool]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const tool = btn.dataset.tool;
                document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentTool = tool;
                
                console.log('Ferramenta selecionada:', tool);
                
                // Mostrar/ocultar controles específicos da caneta
                this.updateToolControls(tool);
                
                if (this.canvas) {
                    this.canvas.style.cursor = this.getCursorForTool(this.currentTool);
                }
            });
        });
        
        // Controles básicos
        if (this.colorPicker) {
            this.colorPicker.addEventListener('change', (e) => {
                this.currentColor = e.target.value;
            });
        }
        
        if (this.strokeWidth) {
            this.strokeWidth.addEventListener('change', (e) => {
                this.currentStrokeWidth = parseInt(e.target.value);
            });
        }
        
        if (this.fontSize) {
            this.fontSize.addEventListener('change', (e) => {
                this.currentFontSize = parseInt(e.target.value);
            });
        }
        
        if (this.penOpacity) {
            this.penOpacity.addEventListener('change', (e) => {
                this.currentPenOpacity = parseFloat(e.target.value);
            });
        }
        
        // Botões de ação
        const exportBtn = document.getElementById('pdf-export');
        const undoBtn = document.getElementById('pdf-undo');
        const redoBtn = document.getElementById('pdf-redo');
        const clearBtn = document.getElementById('pdf-clear-page');
        
        if (exportBtn) {
            exportBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.exportPdf();
            });
        }
        
        if (undoBtn) {
            undoBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.undo();
            });
        }
        
        if (redoBtn) {
            redoBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.redo();
            });
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.clearPage();
            });
        }
        
        // Controles de zoom
        const zoomInBtn = document.getElementById('zoom-in');
        const zoomOutBtn = document.getElementById('zoom-out');
        
        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.zoomIn();
            });
        }
        
        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.zoomOut();
            });
        }
        
        // Navegação de páginas
        const prevPageBtn = document.getElementById('prev-page');
        const nextPageBtn = document.getElementById('next-page');
        const pageJumpInput = document.getElementById('page-jump');
        
        if (prevPageBtn) {
            console.log('PDFCanvasEditor: Configurando event listener para botão anterior');
            prevPageBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('PDFCanvasEditor: Botão anterior clicado');
                this.previousPage();
            });
        } else {
            console.warn('PDFCanvasEditor: Botão anterior não encontrado');
        }
        
        if (nextPageBtn) {
            console.log('PDFCanvasEditor: Configurando event listener para botão próximo');
            nextPageBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('PDFCanvasEditor: Botão próximo clicado');
                this.nextPage();
            });
        } else {
            console.warn('PDFCanvasEditor: Botão próximo não encontrado');
        }
        
        if (pageJumpInput) {
            pageJumpInput.addEventListener('change', (e) => {
                const pageNum = parseInt(e.target.value);
                if (pageNum >= 1 && pageNum <= this.totalPages) {
                    this.currentPage = pageNum - 1;
                    this.selectedElement = null;
                    this.renderPage();
                    this.updatePageInfo();
                    this.updatePropertiesPanel();
                } else {
                    e.target.value = this.currentPage + 1;
                }
            });
        }
        
        // Atalhos de teclado
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
                e.preventDefault();
                this.undo();
            } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
                e.preventDefault();
                this.redo();
            } else if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                this.exportPdf();
            } else if (e.key === 'ArrowLeft' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                this.previousPage();
            } else if (e.key === 'ArrowRight' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                this.nextPage();
            }
        });
        
        console.log('PDFCanvasEditor: Elementos da toolbar configurados');
    }
    
    updateToolControls(tool) {
        const penOpacityControl = document.getElementById('pdf-pen-opacity');
        const fontSizeControl = document.getElementById('pdf-font-size');
        
        if (penOpacityControl) {
            if (tool === 'pen') {
                penOpacityControl.style.display = 'block';
                fontSizeControl.style.display = 'none';
            } else {
                penOpacityControl.style.display = 'none';
                fontSizeControl.style.display = 'block';
            }
        }
    }
    
    setupEventListeners() {
        // Event listeners serão configurados no canvas
    }
    
    setupCanvas() {
        console.log('PDFCanvasEditor: Configurando canvas...');
        this.canvas = document.getElementById('pdf-canvas');
        if (!this.canvas) {
            console.error('Canvas não encontrado!');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        
        // Configurar tamanho inicial do canvas
        this.canvas.width = 800;
        this.canvas.height = 600;
        
        // Event listeners do canvas
        this.canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.onMouseUp(e));
        // Scroll do mouse desabilitado para evitar zoom acidental
        // this.canvas.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
        
        // Evitar contexto do menu do botão direito
        this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
        
        // Desenhar um placeholder inicial
        this.drawPlaceholder();
        
        console.log('PDFCanvasEditor: Canvas configurado');
    }
    
    drawPlaceholder() {
        if (!this.ctx) return;
        
        // Limpar canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Desenhar fundo branco
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Desenhar borda
        this.ctx.strokeStyle = '#cccccc';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Desenhar texto de placeholder
        this.ctx.fillStyle = '#666666';
        this.ctx.font = '16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(
            'Editor PDF - Carregue um arquivo PDF para começar',
            this.canvas.width / 2,
            this.canvas.height / 2
        );
        this.ctx.fillText(
            'Use as ferramentas acima para desenhar',
            this.canvas.width / 2,
            this.canvas.height / 2 + 30
        );
        
        // Reset context
        this.ctx.textAlign = 'left';
    }
    
    async loadPDF(fileInput) {
        console.log('PDFCanvasEditor: Iniciando carregamento de PDF...');
        
        if (!fileInput.files[0]) {
            console.log('PDFCanvasEditor: Nenhum arquivo selecionado');
            return Promise.resolve();
        }
        
        const file = fileInput.files[0];
        console.log('PDFCanvasEditor: Arquivo selecionado:', file.name, 'Tamanho:', file.size, 'Tipo:', file.type);
        
        if (file.type !== 'application/pdf') {
            console.error('PDFCanvasEditor: Arquivo não é um PDF válido');
            window.toolHubApp?.showToast('Por favor, selecione um arquivo PDF válido', 'error');
            return Promise.reject(new Error('Arquivo não é um PDF válido'));
        }
        
        try {
            const editorContainer = document.getElementById('pdf-canvas-editor');
            if (editorContainer) {
                editorContainer.classList.add('loading');
                console.log('PDFCanvasEditor: Loading overlay ativado');
            }
            
            console.log('PDFCanvasEditor: Convertendo arquivo para ArrayBuffer...');
            const arrayBuffer = await file.arrayBuffer();
            console.log('PDFCanvasEditor: ArrayBuffer criado, tamanho:', arrayBuffer.byteLength);

            // Load with pdf-lib for modification later
            console.log('PDFCanvasEditor: Carregando com PDF-lib...');
            this.pdfDoc = await PDFLib.PDFDocument.load(arrayBuffer.slice(0));
            console.log('PDFCanvasEditor: PDF-lib carregado ✓');

            // Load with PDF.js for rendering
            console.log('PDFCanvasEditor: Carregando com PDF.js...');
            const loadingTask = pdfjsLib.getDocument({ 
                data: arrayBuffer,
                cMapUrl: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/cmaps/',
                cMapPacked: true
            });
            this.pdfjsDoc = await loadingTask.promise;
            console.log('PDFCanvasEditor: PDF.js carregado ✓ - Total de páginas:', this.pdfjsDoc.numPages);
            
            this.totalPages = this.pdfjsDoc.numPages;
            this.currentPage = 0; // Start with the first page
            this.elements = [];
            this.clearHistory();
            
            console.log('PDFCanvasEditor: Renderizando primeira página...');
            await this.renderPage();
            console.log('PDFCanvasEditor: Página renderizada com sucesso ✓');
            
            // Atualizar informações da página
            this.updatePageInfo();
            this.updateZoomDisplay();
            
            window.toolHubApp?.showToast('PDF carregado com sucesso!', 'success');
            
            return Promise.resolve();
            
        } catch (error) {
            console.error('PDFCanvasEditor: Erro ao carregar PDF:', error);
            console.error('PDFCanvasEditor: Stack trace:', error.stack);
            window.toolHubApp?.showToast('Erro ao carregar PDF: ' + error.message, 'error');
            return Promise.reject(error);
        } finally {
            const editorContainer = document.getElementById('pdf-canvas-editor');
            if (editorContainer) {
                editorContainer.classList.remove('loading');
                console.log('PDFCanvasEditor: Loading overlay removido');
            }
        }
    }
    
    // Método otimizado para renderização rápida (undo/redo)
    renderElementsOnly() {
        if (!this.ctx || !this.pageRenderData) return;
        
        console.log('PDFCanvasEditor: Renderização rápida de elementos...');
        
        // Restaurar o cache da página PDF
        this.ctx.putImageData(this.pageRenderData, 0, 0);
        
        // Renderizar apenas os elementos
        this.renderElements();
        
        console.log('PDFCanvasEditor: Renderização rápida concluída');
    }
    
    async renderPage() {
        console.log('PDFCanvasEditor: Iniciando renderização da página...');
        console.log('PDFCanvasEditor: Página solicitada:', this.currentPage + 1, 'de', this.totalPages);
        
        if (!this.pdfjsDoc || this.isRendering) {
            console.log('PDFCanvasEditor: Renderização bloqueada - pdfjsDoc:', !!this.pdfjsDoc, 'isRendering:', this.isRendering);
            return;
        }
        
        if (this.currentPage < 0 || this.currentPage >= this.totalPages) {
            console.error('PDFCanvasEditor: Página inválida:', this.currentPage, 'Total:', this.totalPages);
            return;
        }
        
        try {
            this.isRendering = true;
            
            // Não mostrar loading overlay para operações rápidas como undo/redo
            const isQuickOperation = this.pageRenderData !== null;
            const editorContainer = document.getElementById('pdf-canvas-editor');
            if (editorContainer && !isQuickOperation) {
                editorContainer.classList.add('loading');
                console.log('PDFCanvasEditor: Loading overlay ativado para renderização');
            }

            console.log('PDFCanvasEditor: Renderizando página', this.currentPage + 1, 'de', this.totalPages);
            
            // pdf.js pages are 1-based.
            const pageIndex = this.currentPage + 1;
            console.log('PDFCanvasEditor: Solicitando página do PDF.js:', pageIndex);
            const page = await this.pdfjsDoc.getPage(pageIndex);
            console.log('PDFCanvasEditor: Página obtida do PDF.js ✓');
            
            const viewport = page.getViewport({ scale: this.scale });
            console.log('PDFCanvasEditor: Viewport calculado:', viewport.width, 'x', viewport.height);
            
            // Verificar se precisa redimensionar o canvas
            const needsResize = this.canvas.width !== viewport.width || this.canvas.height !== viewport.height;
            
            if (needsResize) {
                // Adjust canvas size
                this.canvas.height = viewport.height;
                this.canvas.width = viewport.width;
                this.canvas.style.width = `${viewport.width}px`;
                this.canvas.style.height = `${viewport.height}px`;
                this.canvas.style.display = 'block';
                console.log('PDFCanvasEditor: Canvas redimensionado para:', viewport.width, 'x', viewport.height);
            }
            
            // Render page content
            const renderContext = {
                canvasContext: this.ctx,
                viewport: viewport,
                intent: 'display'
            };
            
            console.log('PDFCanvasEditor: Iniciando renderização do PDF...');
            const renderTask = page.render(renderContext);
            await renderTask.promise;
            console.log('PDFCanvasEditor: PDF renderizado no canvas ✓');

            // Cache the rendered page to speed up drawing previews
            this.pageRenderData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
            console.log('PDFCanvasEditor: Cache da página criado');
            
            // Render drawn elements on top
            this.renderElements();
            console.log('PDFCanvasEditor: Elementos desenhados');
            
            // Update zoom display
            this.updateZoomDisplay();
            console.log('PDFCanvasEditor: Display de zoom atualizado');
            
        } catch (error) {
            console.error('PDFCanvasEditor: Erro ao renderizar página:', error);
            console.error('PDFCanvasEditor: Stack trace:', error.stack);
            // Fallback: render placeholder
            this.renderPDFPlaceholder();
        } finally {
            this.isRendering = false;
            const editorContainer = document.getElementById('pdf-canvas-editor');
            if (editorContainer) {
                editorContainer.classList.remove('loading');
                console.log('PDFCanvasEditor: Loading overlay removido');
            }
            this.updatePageInfo();
            console.log('PDFCanvasEditor: Renderização concluída para página:', this.currentPage + 1);
        }
    }
    
    renderPDFPlaceholder() {
        if (!this.canvas) return;
        
        const width = this.canvas.width || 800;
        const height = this.canvas.height || 600;
        
        // Placeholder visual simulado
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, width, height);
        
        // Borda da página
        this.ctx.strokeStyle = '#cccccc';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(0, 0, width, height);
        
        // Texto de placeholder
        this.ctx.fillStyle = '#666666';
        this.ctx.font = '16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(
            `Página PDF ${this.currentPage + 1} (Placeholder)`,
            width / 2,
            height / 2
        );
        this.ctx.fillText(
            'Arraste ferramentas de desenho',
            width / 2,
            height / 2 + 30
        );
        
        // Reset context
        this.ctx.textAlign = 'left';
    }
    
    renderElements() {
        console.log('PDFCanvasEditor: Renderizando elementos...');
        try {
            const pageElements = this.elements.filter(element => element.page === this.currentPage);
            console.log('PDFCanvasEditor: Elementos da página atual:', pageElements.length);
            
            // Usar requestAnimationFrame para renderização suave
            requestAnimationFrame(() => {
                pageElements.forEach((element, index) => {
                    try {
                        this.renderElement(element, index === this.selectedElement);
                    } catch (error) {
                        console.warn('PDFCanvasEditor: Erro ao renderizar elemento:', error, element);
                    }
                });
                console.log('PDFCanvasEditor: Elementos renderizados com sucesso');
            });
        } catch (error) {
            console.error('PDFCanvasEditor: Erro ao renderizar elementos:', error);
        }
    }
    
    renderElement(element, isSelected = false) {
        const ctx = this.ctx;
        
        ctx.save();
        
        switch (element.type) {
            case 'line':
                ctx.strokeStyle = element.color;
                ctx.lineWidth = element.strokeWidth;
                ctx.beginPath();
                ctx.moveTo(element.x1, element.y1);
                ctx.lineTo(element.x2, element.y2);
                ctx.stroke();
                break;
                
            case 'rect':
                ctx.strokeStyle = element.color;
                ctx.fillStyle = element.fillColor || 'transparent';
                ctx.lineWidth = element.strokeWidth;
                ctx.fillRect(element.x, element.y, element.width, element.height);
                ctx.strokeRect(element.x, element.y, element.width, element.height);
                break;
                
            case 'circle':
                ctx.strokeStyle = element.color;
                ctx.fillStyle = element.fillColor || 'transparent';
                ctx.lineWidth = element.strokeWidth;
                ctx.beginPath();
                ctx.arc(element.x, element.y, element.radius, 0, 2 * Math.PI);
                ctx.fill();
                ctx.stroke();
                break;
                
            case 'text':
                ctx.fillStyle = element.color;
                ctx.font = `${element.fontSize}px ${element.fontFamily}`;
                ctx.textAlign = element.textAlign || 'left';
                ctx.save();
                
                // Suporte a rotação
                if (element.rotation) {
                    ctx.translate(element.x, element.y);
                    ctx.rotate(element.rotation * Math.PI / 180);
                    ctx.fillText(element.text, 0, 0);
                } else {
                    ctx.fillText(element.text, element.x, element.y);
                }
                ctx.restore();
                break;
                
            case 'image':
                const img = this.loadedImages[element.imageId];
                if (img) {
                    ctx.drawImage(img, element.x, element.y, element.width, element.height);
                }
                break;
                
            case 'highlight':
                ctx.fillStyle = element.color + '80'; // Adicionar transparência
                ctx.fillRect(element.x, element.y, element.width, element.height);
                break;
                
            case 'pen':
                if (element.path && element.path.length > 1) {
                    ctx.save();
                    ctx.strokeStyle = element.color;
                    ctx.lineWidth = element.strokeWidth;
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';
                    ctx.globalAlpha = element.opacity || 1;
                    
                    ctx.beginPath();
                    ctx.moveTo(element.path[0].x, element.path[0].y);
                    
                    for (let i = 1; i < element.path.length; i++) {
                        ctx.lineTo(element.path[i].x, element.path[i].y);
                    }
                    
                    ctx.stroke();
                    ctx.restore();
                }
                break;
        }
        
        // Destacar elemento selecionado
        if (isSelected) {
            ctx.strokeStyle = '#ff6600';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            
            let bounds = this.getElementBounds(element);
            ctx.strokeRect(bounds.x - 5, bounds.y - 5, bounds.width + 10, bounds.height + 10);
            ctx.setLineDash([]);
        }
        
        ctx.restore();
    }
    
    getElementBounds(element) {
        switch (element.type) {
            case 'image':
            case 'rect':
            case 'highlight':
                return { x: element.x, y: element.y, width: element.width, height: element.height };
            case 'circle':
                return { 
                    x: element.x - element.radius, 
                    y: element.y - element.radius, 
                    width: element.radius * 2, 
                    height: element.radius * 2 
                };
            case 'text':
                const textWidth = this.ctx.measureText(element.text).width;
                return { x: element.x, y: element.y - element.fontSize, width: textWidth, height: element.fontSize };
            case 'pen':
                if (element.path && element.path.length > 0) {
                    let minX = element.path[0].x;
                    let maxX = element.path[0].x;
                    let minY = element.path[0].y;
                    let maxY = element.path[0].y;
                    
                    for (const point of element.path) {
                        minX = Math.min(minX, point.x);
                        maxX = Math.max(maxX, point.x);
                        minY = Math.min(minY, point.y);
                        maxY = Math.max(maxY, point.y);
                    }
                    
                    return {
                        x: minX - element.strokeWidth / 2,
                        y: minY - element.strokeWidth / 2,
                        width: maxX - minX + element.strokeWidth,
                        height: maxY - minY + element.strokeWidth
                    };
                }
                return { x: element.x, y: element.y, width: 20, height: 20 };
            default:
                return { x: element.x, y: element.y, width: 20, height: 20 };
        }
    }
    
    applyPanTransform() {
        // Implementar pan do canvas
        this.ctx.translate(this.panOffset.x, this.panOffset.y);
    }
    
    getCursorForTool(tool) {
        const cursors = {
            'select': 'move',
            'text': 'text',
            'line': 'crosshair',
            'rect': 'crosshair',
            'circle': 'crosshair',
            'image': 'copy',
            'highlight': 'crosshair',
            'pen': 'crosshair',
            'zoom-in': 'zoom-in',
            'zoom-out': 'zoom-out'
        };
        return cursors[tool] || 'default';
    }
    
    onMouseDown(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        this.startPos = { x, y };
        
        // Verificar clique em elemento existente
        if (this.currentTool === 'select') {
            this.selectElement({ x, y });
            
            // Se clicou em um elemento, preparar para arrastar
            if (this.selectedElement !== null) {
                const element = this.elements[this.selectedElement];
                this.isDragging = true;
                this.dragOffset = {
                    x: x - element.x,
                    y: y - element.y
                };
                return;
            }
        } else if (this.currentTool === 'text') {
            this.addTextAt(x, y);
            return;
        } else if (this.currentTool === 'pen') {
            this.isDrawing = true;
            this.penPath = [{ x, y }];
            this.ctx.beginPath();
            this.ctx.moveTo(x, y);
            return;
        }
        
        this.isDrawing = true;
        this.ctx.beginPath();
    }
    
    onMouseMove(e) {
        e.preventDefault();
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Arrastar elemento
        if (this.isDragging && this.selectedElement !== null) {
            const element = this.elements[this.selectedElement];
            element.x = x - this.dragOffset.x;
            element.y = y - this.dragOffset.y;
            
            // Re-renderizar
            if (this.pageRenderData) {
                this.ctx.putImageData(this.pageRenderData, 0, 0);
            }
            this.renderElements();
            return;
        }
        
        if (!this.isDrawing) return;
        
        // Restore from cache to avoid re-rendering the whole PDF page
        if (this.pageRenderData) {
            this.ctx.putImageData(this.pageRenderData, 0, 0);
        }
        
        this.renderElements();
        
        // Desenho específico para cada ferramenta
        if (this.currentTool === 'pen') {
            this.penPath.push({ x, y });
            this.drawPenPreview();
        } else if (this.startPos) {
            // Preview do desenho atual para outras ferramentas
            this.drawPreview(this.startPos, { x, y });
        }
    }
    
    onMouseUp(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Finalizar drag
        if (this.isDragging) {
            this.isDragging = false;
            this.saveToHistory();
            return;
        }
        
        if (!this.isDrawing) return;
        
        if (this.currentTool === 'pen') {
            // Finalizar desenho da caneta
            this.addPenElement();
            this.saveToHistory();
            this.isDrawing = false;
            this.penPath = [];
        } else if (this.startPos) {
            const rect = this.canvas.getBoundingClientRect();
            const endPos = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
            
            this.addElement(this.startPos, endPos);
            this.saveToHistory();
            
            this.isDrawing = false;
            this.startPos = null;
        }
    }
    
    // Método de zoom com scroll desabilitado
    // onWheel(e) {
    //     e.preventDefault();
    //     
    //     const delta = e.deltaY > 0 ? -0.1 : 0.1;
    //     const newScale = Math.max(0.25, Math.min(3, this.scale + delta));
    //     
    //     if (newScale !== this.scale) {
    //         this.scale = newScale;
    //         this.renderPage();
    //     }
    // }
    
    drawPenPreview() {
        if (this.penPath.length < 2) return;
        
        this.ctx.save();
        this.ctx.strokeStyle = this.currentColor;
        this.ctx.lineWidth = this.currentStrokeWidth;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.globalAlpha = this.currentPenOpacity;
        
        this.ctx.beginPath();
        this.ctx.moveTo(this.penPath[0].x, this.penPath[0].y);
        
        for (let i = 1; i < this.penPath.length; i++) {
            this.ctx.lineTo(this.penPath[i].x, this.penPath[i].y);
        }
        
        this.ctx.stroke();
        this.ctx.restore();
    }
    
    addPenElement() {
        if (this.penPath.length < 2) return;
        
        const element = {
            id: Date.now(),
            type: 'pen',
            path: [...this.penPath], // Cópia do array de pontos
            color: this.currentColor,
            strokeWidth: this.currentStrokeWidth,
            opacity: this.currentPenOpacity,
            page: this.currentPage,
            timestamp: Date.now()
        };
        
        this.elements.push(element);
    }
    
    drawPreview(start, current) {
        this.ctx.save();
        this.ctx.strokeStyle = this.currentColor;
        this.ctx.lineWidth = this.currentStrokeWidth;
        this.ctx.beginPath();
        
        switch (this.currentTool) {
            case 'line':
                this.ctx.moveTo(start.x, start.y);
                this.ctx.lineTo(current.x, current.y);
                this.ctx.stroke();
                break;
                
            case 'rect':
                const width = current.x - start.x;
                const height = current.y - start.y;
                this.ctx.strokeRect(start.x, start.y, width, height);
                break;
                
            case 'circle':
                const radius = Math.sqrt(
                    Math.pow(current.x - start.x, 2) + 
                    Math.pow(current.y - start.y, 2)
                );
                this.ctx.arc(start.x, start.y, radius, 0, 2 * Math.PI);
                this.ctx.stroke();
                break;
                
            case 'highlight':
                const hWidth = current.x - start.x;
                const hHeight = current.y - start.y;
                this.ctx.fillStyle = this.currentColor + '80';
                this.ctx.fillRect(start.x, start.y, hWidth, hHeight);
                break;
        }
        
        this.ctx.restore();
    }
    
    addElement(start, end) {
        const element = {
            id: Date.now(),
            type: this.currentTool,
            x: start.x,
            y: start.y,
            color: this.currentColor,
            strokeWidth: this.currentStrokeWidth,
            page: this.currentPage,
            timestamp: Date.now()
        };
        
        switch (this.currentTool) {
            case 'line':
                element.x1 = start.x;
                element.y1 = start.y;
                element.x2 = end.x;
                element.y2 = end.y;
                break;
                
            case 'rect':
            case 'highlight':
                element.width = end.x - start.x;
                element.height = end.y - start.y;
                break;
                
            case 'circle':
                const radius = Math.sqrt(
                    Math.pow(end.x - start.x, 2) + 
                    Math.pow(end.y - start.y, 2)
                );
                element.radius = radius;
                break;
        }
        
        if (this.currentTool !== 'select' && this.currentTool !== 'text') {
            this.elements.push(element);
        }
    }
    
    addTextAt(x, y) {
        const text = prompt('Digite o texto:');
        if (!text) return;
        
        const element = {
            id: Date.now(),
            type: 'text',
            x: x,
            y: y,
            text: text,
            color: this.currentColor,
            fontSize: this.currentFontSize,
            fontFamily: this.currentFont,
            page: this.currentPage,
            timestamp: Date.now()
        };
        
        this.elements.push(element);
        this.saveToHistory();
        this.renderPage();
    }
    
    async handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        try {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const imageId = 'img_' + Date.now();
                    this.loadedImages[imageId] = img;
                    
                    // Calcular tamanho proporcional (max 300px de largura)
                    let width = img.width;
                    let height = img.height;
                    const maxWidth = 300;
                    
                    if (width > maxWidth) {
                        const ratio = maxWidth / width;
                        width = maxWidth;
                        height = height * ratio;
                    }
                    
                    // Adicionar imagem no centro do canvas
                    const element = {
                        id: Date.now(),
                        type: 'image',
                        imageId: imageId,
                        x: (this.canvas.width / 2) - (width / 2),
                        y: (this.canvas.height / 2) - (height / 2),
                        width: width,
                        height: height,
                        page: this.currentPage,
                        timestamp: Date.now()
                    };
                    
                    this.elements.push(element);
                    this.saveToHistory();
                    this.renderPage();
                    
                    window.toolHubApp?.showToast('Imagem adicionada! Arraste para reposicionar.', 'success');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        } catch (error) {
            console.error('Erro ao carregar imagem:', error);
            window.toolHubApp?.showToast('Erro ao carregar imagem', 'error');
        }
        
        // Limpar input
        event.target.value = '';
    }
    
    selectElement(pos) {
        // Buscar elemento baseado na posição
        const clickedElement = this.elements
            .filter(el => el.page === this.currentPage)
            .find(el => this.isPointInElement(pos, el));
        
        this.selectedElement = clickedElement ? 
            this.elements.indexOf(clickedElement) : null;
            
        this.updatePropertiesPanel();
        this.renderPage();
    }
    
    isPointInElement(pos, element) {
        switch (element.type) {
            case 'line':
                return this.isPointNearLine(pos, element);
            case 'rect':
            case 'highlight':
            case 'image':
                return pos.x >= element.x && pos.x <= element.x + element.width &&
                       pos.y >= element.y && pos.y <= element.y + element.height;
            case 'circle':
                const distance = Math.sqrt(
                    Math.pow(pos.x - element.x, 2) + 
                    Math.pow(pos.y - element.y, 2)
                );
                return distance <= element.radius;
            case 'text':
                // Aproximação simples para texto
                const textWidth = this.ctx.measureText(element.text).width;
                return pos.x >= element.x && pos.x <= element.x + textWidth &&
                       pos.y >= element.y - element.fontSize && pos.y <= element.y;
            case 'pen':
                if (element.path && element.path.length > 1) {
                    const threshold = element.strokeWidth + 5;
                    for (let i = 0; i < element.path.length - 1; i++) {
                        const p1 = element.path[i];
                        const p2 = element.path[i + 1];
                        if (this.isPointNearLine(pos, { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y }, threshold)) {
                            return true;
                        }
                    }
                }
                return false;
        }
        return false;
    }
    
    isPointNearLine(pos, line, threshold = 5) {
        const A = line.y2 - line.y1;
        const B = line.x1 - line.x2;
        const C = line.x2 * line.y1 - line.x1 * line.y2;
        
        const distance = Math.abs(A * pos.x + B * pos.y + C) / 
                        Math.sqrt(A * A + B * B);
        
        return distance <= threshold;
    }
    
    updatePropertiesPanel() {
        const panel = document.getElementById('element-properties');
        const element = this.selectedElement !== null ? 
            this.elements[this.selectedElement] : null;
        
        if (!element) {
            panel.innerHTML = '<p>Nenhum elemento selecionado</p>';
            return;
        }
        
        panel.innerHTML = `
            <div class="property-group">
                <label>Tipo: ${this.getElementTypeName(element.type)}</label>
            </div>
            <div class="property-group">
                <label>Cor:</label>
                <input type="color" value="${element.color}" 
                       onchange="pdfEditor.changeElementColor(${this.selectedElement}, this.value)">
            </div>
            <div class="property-group">
                <label>Tamanho da linha:</label>
                <input type="range" min="1" max="10" value="${element.strokeWidth || 2}"
                       onchange="pdfEditor.changeElementStrokeWidth(${this.selectedElement}, this.value)">
            </div>
            ${element.type === 'text' ? `
            <div class="property-group">
                <label>Tamanho da fonte:</label>
                <input type="range" min="8" max="48" value="${element.fontSize}"
                       onchange="pdfEditor.changeElementFontSize(${this.selectedElement}, this.value)">
            </div>
            ` : ''}
            ${element.type === 'pen' ? `
            <div class="property-group">
                <label>Opacidade:</label>
                <input type="range" min="0.1" max="1" step="0.1" value="${element.opacity || 1}"
                       onchange="pdfEditor.changeElementOpacity(${this.selectedElement}, this.value)">
            </div>
            ` : ''}
            <div class="property-group">
                <button class="btn-danger" onclick="pdfEditor.deleteElement(${this.selectedElement})">
                    Deletar Elemento
                </button>
            </div>
        `;
    }
    
    getElementTypeName(type) {
        const names = {
            'line': 'Linha',
            'rect': 'Retângulo',
            'circle': 'Círculo',
            'text': 'Texto',
            'image': 'Imagem',
            'highlight': 'Marcador',
            'pen': 'Caneta'
        };
        return names[type] || type;
    }
    
    changeElementColor(index, color) {
        if (this.elements[index]) {
            this.elements[index].color = color;
            this.saveToHistory();
            this.renderPage();
        }
    }
    
    changeElementStrokeWidth(index, width) {
        if (this.elements[index]) {
            this.elements[index].strokeWidth = parseInt(width);
            this.saveToHistory();
            this.renderPage();
        }
    }
    
    changeElementFontSize(index, size) {
        if (this.elements[index] && this.elements[index].type === 'text') {
            this.elements[index].fontSize = parseInt(size);
            this.saveToHistory();
            this.renderPage();
        }
    }
    
    changeElementOpacity(index, opacity) {
        if (this.elements[index] && this.elements[index].type === 'pen') {
            this.elements[index].opacity = parseFloat(opacity);
            this.saveToHistory();
            this.renderPage();
        }
    }
    
    deleteElement(index) {
        if (confirm('Tem certeza que deseja deletar este elemento?')) {
            this.elements.splice(index, 1);
            this.selectedElement = null;
            this.saveToHistory();
            this.renderPage();
            this.updatePropertiesPanel();
        }
    }
    
    clearPage() {
        if (confirm('Tem certeza que deseja limpar todos os elementos desta página?')) {
            this.elements = this.elements.filter(el => el.page !== this.currentPage);
            this.selectedElement = null;
            this.saveToHistory();
            
            // Usar renderização rápida para evitar flash branco
            this.renderElementsOnly();
            this.updatePropertiesPanel();
            window.toolHubApp?.showToast('Página limpa com sucesso', 'success');
        }
    }
    
    previousPage() {
        console.log('PDFCanvasEditor: Tentando ir para página anterior...');
        console.log('PDFCanvasEditor: Página atual:', this.currentPage, 'Total de páginas:', this.totalPages);
        
        if (this.currentPage > 0) {
            this.currentPage--;
            console.log('PDFCanvasEditor: Mudando para página:', this.currentPage + 1);
            this.selectedElement = null;
            this.renderPage();
            this.updatePageInfo();
            this.updatePropertiesPanel();
        } else {
            console.log('PDFCanvasEditor: Já está na primeira página');
        }
    }
    
    nextPage() {
        console.log('PDFCanvasEditor: Tentando ir para próxima página...');
        console.log('PDFCanvasEditor: Página atual:', this.currentPage, 'Total de páginas:', this.totalPages);
        
        if (this.currentPage < this.totalPages - 1) {
            this.currentPage++;
            console.log('PDFCanvasEditor: Mudando para página:', this.currentPage + 1);
            this.selectedElement = null;
            this.renderPage();
            this.updatePageInfo();
            this.updatePropertiesPanel();
        } else {
            console.log('PDFCanvasEditor: Já está na última página');
        }
    }
    
    updatePageInfo() {
        console.log('PDFCanvasEditor: Atualizando informações da página...');
        
        const currentPageNum = document.getElementById('current-page-num');
        const totalPagesNum = document.getElementById('total-pages-num');
        const pageJumpInput = document.getElementById('page-jump');
        
        if (currentPageNum) {
            currentPageNum.textContent = this.currentPage + 1;
            console.log('PDFCanvasEditor: Página atual atualizada para:', this.currentPage + 1);
        } else {
            console.warn('PDFCanvasEditor: Elemento current-page-num não encontrado');
        }
        
        if (totalPagesNum) {
            totalPagesNum.textContent = this.totalPages;
            console.log('PDFCanvasEditor: Total de páginas atualizado para:', this.totalPages);
        } else {
            console.warn('PDFCanvasEditor: Elemento total-pages-num não encontrado');
        }
        
        if (pageJumpInput) {
            pageJumpInput.value = this.currentPage + 1;
            pageJumpInput.max = this.totalPages;
            console.log('PDFCanvasEditor: Campo de navegação atualizado');
        }
        
        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        
        if (prevBtn) {
            prevBtn.disabled = this.currentPage === 0;
            console.log('PDFCanvasEditor: Botão anterior:', prevBtn.disabled ? 'desabilitado' : 'habilitado');
        }
        
        if (nextBtn) {
            nextBtn.disabled = this.currentPage === this.totalPages - 1;
            console.log('PDFCanvasEditor: Botão próximo:', nextBtn.disabled ? 'desabilitado' : 'habilitado');
        }
        
        console.log('PDFCanvasEditor: Informações da página atualizadas');
    }
    
    updateZoomDisplay() {
        console.log('PDFCanvasEditor: Atualizando display de zoom...');
        const zoomLevel = document.querySelector('.zoom-level');
        if (zoomLevel) {
            zoomLevel.textContent = Math.round(this.scale * 100) + '%';
            console.log('PDFCanvasEditor: Zoom atualizado para:', zoomLevel.textContent);
        } else {
            console.warn('PDFCanvasEditor: Elemento zoom-level não encontrado');
        }
    }
    
    zoomIn() {
        this.scale = Math.min(3, this.scale + 0.25);
        this.renderPage();
        this.updateZoomDisplay();
    }
    
    zoomOut() {
        this.scale = Math.max(0.25, this.scale - 0.25);
        this.renderPage();
        this.updateZoomDisplay();
    }
    
    saveToHistory() {
        // Salvar snapshot atual
        this.history = this.history.slice(0, this.historyIndex + 1);
        this.history.push(JSON.parse(JSON.stringify(this.elements)));
        this.historyIndex++;
        
        // Limitar histórico a 50 estados
        if (this.history.length > 50) {
            this.history.shift();
            this.historyIndex--;
        }
        
        this.updateUndoRedoButtons();
    }
    
    updateUndoRedoButtons() {
        const undoBtn = document.getElementById('pdf-undo');
        const redoBtn = document.getElementById('pdf-redo');
        
        if (undoBtn) {
            undoBtn.disabled = this.historyIndex <= 0;
            undoBtn.title = this.historyIndex <= 0 ? 'Nada para desfazer' : 'Desfazer (Ctrl+Z)';
        }
        
        if (redoBtn) {
            redoBtn.disabled = this.historyIndex >= this.history.length - 1;
            redoBtn.title = this.historyIndex >= this.history.length - 1 ? 'Nada para refazer' : 'Refazer (Ctrl+Y)';
        }
    }
    
    clearHistory() {
        this.history = [];
        this.historyIndex = -1;
        this.updateUndoRedoButtons();
    }
    
    async undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.elements = JSON.parse(JSON.stringify(this.history[this.historyIndex]));
            this.selectedElement = null;
            
            // Usar renderização rápida para evitar flash branco
            this.renderElementsOnly();
            this.updatePropertiesPanel();
            this.updateUndoRedoButtons();
            window.toolHubApp?.showToast('Ação desfeita', 'info');
        } else {
            window.toolHubApp?.showToast('Nada para desfazer', 'info');
        }
    }
    
    async redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.elements = JSON.parse(JSON.stringify(this.history[this.historyIndex]));
            this.selectedElement = null;
            
            // Usar renderização rápida para evitar flash branco
            this.renderElementsOnly();
            this.updatePropertiesPanel();
            this.updateUndoRedoButtons();
            window.toolHubApp?.showToast('Ação refeita', 'info');
        } else {
            window.toolHubApp?.showToast('Nada para refazer', 'info');
        }
    }
    
    async exportPdf() {
        if (!this.pdfDoc) {
            window.toolHubApp?.showToast('Carregue um PDF primeiro', 'error');
            return;
        }
        
        try {
            const editorContainer = document.getElementById('pdf-canvas-editor');
            if (editorContainer) {
                editorContainer.classList.add('loading');
            }
            
            // Create a new PDF or load a copy of the original to modify
            const exportedPdf = await PDFLib.PDFDocument.load(await this.pdfDoc.save());
            
            // Adicionar elementos desenhados usando pdf-lib
            await this.addElementsToPdf(exportedPdf);
            
            // Salvar com configurações otimizadas
            const pdfBytes = await exportedPdf.save({
                useObjectStreams: false,
                addDefaultPage: false
            });
            
            // Download
            const blob = new Blob([pdfBytes], {type: 'application/pdf'});
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `pdf-editado-${new Date().toISOString().slice(0, 10)}.pdf`;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            window.toolHubApp?.showToast('PDF exportado com sucesso!', 'success');
            
        } catch (error) {
            console.error('Erro ao exportar PDF:', error);
            window.toolHubApp?.showToast('Erro ao exportar PDF: ' + error.message, 'error');
        } finally {
            const editorContainer = document.getElementById('pdf-canvas-editor');
            if (editorContainer) {
                editorContainer.classList.remove('loading');
            }
        }
    }
    
    async addElementsToPdf(pdfDoc) {
        const elementsByPage = {};
        
        // Agrupar elementos por página
        this.elements.forEach(element => {
            if (!elementsByPage[element.page]) {
                elementsByPage[element.page] = [];
            }
            elementsByPage[element.page].push(element);
        });
        
        // Processar cada página com elementos
        for (const [pageIndexStr, pageElements] of Object.entries(elementsByPage)) {
            const pageIndex = parseInt(pageIndexStr);
            const pages = pdfDoc.getPages();
            
            if (pageIndex < pages.length) {
                const page = pages[pageIndex];
                const {width, height} = page.getSize();
                
                // Adicionar cada elemento à página
                for (const element of pageElements) {
                    await this.drawElementOnPdfPage(page, element, width, height);
                }
            }
        }
    }
    
    async drawElementOnPdfPage(page, element, pageWidth, pageHeight) {
        try {
            // Converter coordenadas do canvas para coordenadas do PDF
            const { rgb, degrees } = PDFLib;

            const color = element.color ? (() => {
                const hex = element.color.slice(1);
                return rgb(
                    parseInt(hex.slice(0, 2), 16) / 255,
                    parseInt(hex.slice(2, 4), 16) / 255,
                    parseInt(hex.slice(4, 6), 16) / 255
                );
            })() : rgb(0, 0, 0);
            
            switch (element.type) {
                case 'text':
                    if (element.text && element.text.trim()) {
                        page.drawText(element.text, {
                            x: Math.max(0, element.x),
                            y: Math.max(0, pageHeight - element.y - (element.fontSize / 2)),
                            size: Math.max(8, element.fontSize || 12),
                            color: color
                        });
                    }
                    break;
                    
                case 'rect':
                case 'highlight':
                    if (element.width > 0 && element.height > 0) {
                        page.drawRectangle({
                            x: Math.max(0, element.x),
                            y: Math.max(0, pageHeight - element.y - element.height),
                            width: Math.min(element.width, pageWidth - element.x),
                            height: Math.min(element.height, pageHeight - element.y),
                            borderColor: color,
                            borderWidth: element.type === 'highlight' ? 0 : (element.strokeWidth || 1),
                            color: element.type === 'highlight' ? color : undefined,
                            opacity: element.type === 'highlight' ? 0.3 : 1,
                            borderOpacity: 1,
                        });
                    }
                    break;
                    
                case 'line':
                    if (element.x1 !== undefined && element.y1 !== undefined && 
                        element.x2 !== undefined && element.y2 !== undefined) {
                        page.drawLine({
                            start: { 
                                x: Math.max(0, element.x1), 
                                y: Math.max(0, pageHeight - element.y1) 
                            },
                            end: { 
                                x: Math.max(0, element.x2), 
                                y: Math.max(0, pageHeight - element.y2) 
                            },
                            thickness: element.strokeWidth || 1,
                            color: color,
                        });
                    }
                    break;

                case 'circle':
                    if (element.radius > 0) {
                        page.drawCircle({
                            x: Math.max(element.radius, element.x),
                            y: Math.max(element.radius, pageHeight - element.y),
                            size: Math.min(element.radius, Math.min(pageWidth, pageHeight) / 2),
                            borderColor: color,
                            borderWidth: element.strokeWidth || 1,
                        });
                    }
                    break;
                    
                case 'image':
                    const img = this.loadedImages[element.imageId];
                    if (img && element.width > 0 && element.height > 0) {
                        try {
                            // Converter imagem para formato que pdf-lib pode usar
                            const canvas = document.createElement('canvas');
                            canvas.width = img.width;
                            canvas.height = img.height;
                            const ctx = canvas.getContext('2d');
                            ctx.drawImage(img, 0, 0);
                            
                            const imageData = canvas.toDataURL('image/png');
                            const pdfDoc = page.doc;
                            const pngImage = await pdfDoc.embedPng(imageData);
                            
                            page.drawImage(pngImage, {
                                x: Math.max(0, element.x),
                                y: Math.max(0, pageHeight - element.y - element.height),
                                width: Math.min(element.width, pageWidth - element.x),
                                height: Math.min(element.height, pageHeight - element.y),
                            });
                        } catch (imgError) {
                            console.warn('Erro ao processar imagem:', imgError);
                        }
                    }
                    break;
            }
        } catch (error) {
            console.warn('Erro ao desenhar elemento no PDF:', error, element);
        }
    }
    
    updateUI() {
        this.updatePageInfo();
    }
    
    // Método de teste para navegação
    testNavigation() {
        console.log('PDFCanvasEditor: Testando navegação...');
        console.log('PDFCanvasEditor: Página atual:', this.currentPage);
        console.log('PDFCanvasEditor: Total de páginas:', this.totalPages);
        console.log('PDFCanvasEditor: PDF.js doc:', !!this.pdfjsDoc);
        
        if (this.totalPages > 1) {
            console.log('PDFCanvasEditor: Testando mudança para página 2...');
            this.currentPage = 1; // Segunda página (índice 1)
            this.renderPage();
            this.updatePageInfo();
        } else {
            console.log('PDFCanvasEditor: PDF tem apenas 1 página, não é possível testar navegação');
        }
    }
}

// Tornar disponível globalmente
window.PDFCanvasEditor = PDFCanvasEditor;
