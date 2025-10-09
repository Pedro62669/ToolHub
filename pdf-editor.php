<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Editor Visual PDF - ToolHub</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="assets/css/pdf-editor.css">
    <style>
        body {
            margin: 0;
            padding: 0;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }
        
        .editor-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 16px 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
            position: relative;
            z-index: 100;
        }
        
        .editor-header h1 {
            color: white;
            margin: 0;
            font-size: 20px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .header-actions {
            display: flex;
            gap: 12px;
            align-items: center;
        }
        
        .file-upload-section {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .file-input-wrapper {
            position: relative;
        }
        
        .file-input-wrapper input[type="file"] {
            position: absolute;
            opacity: 0;
            width: 0;
            height: 0;
        }
        
        .upload-btn {
            background: rgba(255,255,255,0.2);
            border: 2px solid rgba(255,255,255,0.4);
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .upload-btn:hover {
            background: rgba(255,255,255,0.3);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        
        .file-name {
            color: white;
            font-size: 14px;
            max-width: 200px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        
        .close-btn {
            background: rgba(255,255,255,0.2);
            border: 2px solid rgba(255,255,255,0.3);
            color: white;
            padding: 8px 16px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .close-btn:hover {
            background: rgba(255,255,255,0.3);
        }
        
        #pdf-canvas-editor {
            height: calc(100vh - 70px);
            width: 100%;
        }
        
        .toast {
            position: fixed;
            top: 90px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        }
        
        .toast.success {
            background: linear-gradient(135deg, #4CAF50, #45a049);
        }
        
        .toast.error {
            background: linear-gradient(135deg, #f44336, #da190b);
        }
        
        .toast.info {
            background: linear-gradient(135deg, #2196F3, #0b7dda);
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(255,255,255,0.95);
            backdrop-filter: blur(4px);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        }
        
        .loading-overlay.active {
            display: flex;
        }
        
        .spinner {
            width: 60px;
            height: 60px;
            border: 4px solid rgba(102, 126, 234, 0.2);
            border-top: 4px solid #667eea;
            border-radius: 50%;
            animation: spin 0.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    </style>
</head>
<body>
    <!-- Header -->
    <div class="editor-header">
        <h1>
            <span>🎨</span>
            Editor Visual PDF
        </h1>
        <div class="header-actions">
            <div class="file-upload-section">
                <div class="file-input-wrapper">
                    <input type="file" id="pdfFileInput" accept="application/pdf">
                    <button type="button" class="upload-btn" onclick="document.getElementById('pdfFileInput').click()">
                        📤 Carregar PDF
                    </button>
                </div>
                <span class="file-name" id="fileName">Nenhum arquivo</span>
            </div>
            <button type="button" class="close-btn" onclick="window.close()">
                ✕ Fechar
            </button>
        </div>
    </div>

    <!-- PDF Canvas Editor Container -->
    <div id="pdf-canvas-editor"></div>

    <!-- Loading Overlay -->
    <div class="loading-overlay" id="loadingOverlay">
        <div class="spinner"></div>
    </div>

    <!-- PDF.js Library -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
    <script>
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        
        // Configurações adicionais do PDF.js
        pdfjsLib.GlobalWorkerOptions.workerPort = null;
    </script>

    <!-- PDF-lib Library -->
    <script src="https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js"></script>

    <!-- PDF Canvas Editor -->
    <script src="assets/js/pdf-canvas-editor.js"></script>

    <script>
        // Toast notification system
        window.toolHubApp = {
            showToast: function(message, type = 'info') {
                const toast = document.createElement('div');
                toast.className = `toast ${type}`;
                toast.textContent = message;
                document.body.appendChild(toast);
                
                setTimeout(() => {
                    toast.style.animation = 'slideIn 0.3s ease reverse';
                    setTimeout(() => toast.remove(), 300);
                }, 3000);
            }
        };

        // Initialize PDF Editor
        let pdfEditor = null;
        
        // Wait for DOM to be ready
        document.addEventListener('DOMContentLoaded', () => {
            console.log('Inicializando Editor Visual PDF...');
            console.log('DOM carregado, verificando elementos...');
            
            // Verificar se o container existe
            const editorContainer = document.getElementById('pdf-canvas-editor');
            if (!editorContainer) {
                console.error('Container pdf-canvas-editor não encontrado!');
                window.toolHubApp?.showToast('Erro: Container do editor não encontrado', 'error');
                return;
            }
            console.log('Container pdf-canvas-editor encontrado');
            
            // Aguardar um pouco para garantir que todas as bibliotecas foram carregadas
            setTimeout(() => {
                console.log('Verificando bibliotecas...');
                
                // Verificar se as bibliotecas estão carregadas
                if (typeof PDFLib === 'undefined') {
                    console.error('PDF-lib não carregado!');
                    window.toolHubApp?.showToast('Erro: PDF-lib não carregado', 'error');
                    return;
                }
                console.log('PDF-lib carregado ✓');
                
                if (typeof pdfjsLib === 'undefined') {
                    console.error('PDF.js não carregado!');
                    window.toolHubApp?.showToast('Erro: PDF.js não carregado', 'error');
                    return;
                }
                console.log('PDF.js carregado ✓');
                
                if (typeof PDFCanvasEditor === 'undefined') {
                    console.error('PDFCanvasEditor não carregado!');
                    window.toolHubApp?.showToast('Erro: PDFCanvasEditor não carregado', 'error');
                    return;
                }
                console.log('PDFCanvasEditor carregado ✓');
                
                // Create editor instance
                try {
                    console.log('Criando instância do editor...');
                    pdfEditor = new PDFCanvasEditor();
                    window.pdfEditor = pdfEditor;
                    console.log('Editor PDF criado com sucesso ✓');
                } catch (error) {
                    console.error('Erro ao criar editor PDF:', error);
                    window.toolHubApp?.showToast('Erro ao inicializar editor: ' + error.message, 'error');
                    return;
                }
                
                initializeEditorEvents();
            }, 500); // Aumentar o tempo de espera
        });
        
        function initializeEditorEvents() {
            console.log('Inicializando eventos do editor...');
            
            // File input handler
            const pdfFileInput = document.getElementById('pdfFileInput');
            const fileNameSpan = document.getElementById('fileName');
            
            console.log('Elementos encontrados:', {
                pdfFileInput: !!pdfFileInput,
                fileNameSpan: !!fileNameSpan,
                pdfEditor: !!pdfEditor
            });
            
            if (pdfFileInput && fileNameSpan && pdfEditor) {
                console.log('Configurando event listener para carregamento de PDF...');
                pdfFileInput.addEventListener('change', (e) => {
                    console.log('Arquivo selecionado no editor principal');
                    if (e.target.files[0]) {
                        const file = e.target.files[0];
                        console.log('Arquivo:', file.name, 'Tamanho:', file.size, 'Tipo:', file.type);
                        fileNameSpan.textContent = file.name;
                        
                        // Show loading
                        const loadingOverlay = document.getElementById('loadingOverlay');
                        if (loadingOverlay) {
                            loadingOverlay.classList.add('active');
                            console.log('Loading overlay ativado');
                        }
                        
                        // Load PDF with a small delay to ensure UI updates
                        setTimeout(() => {
                            console.log('Iniciando carregamento no editor principal...');
                            pdfEditor.loadPDF(pdfFileInput)
                                .then(() => {
                                    console.log('PDF carregado com sucesso no editor principal');
                                    if (loadingOverlay) {
                                        loadingOverlay.classList.remove('active');
                                    }
                                    window.toolHubApp?.showToast('PDF carregado com sucesso!', 'success');
                                })
                                .catch((error) => {
                                    console.error('Erro ao carregar PDF no editor principal:', error);
                                    if (loadingOverlay) {
                                        loadingOverlay.classList.remove('active');
                                    }
                                    window.toolHubApp?.showToast('Erro ao carregar PDF: ' + error.message, 'error');
                                });
                        }, 100);
                    }
                });
                console.log('Event listener configurado com sucesso');
            } else {
                console.error('Elementos necessários não encontrados:', {
                    pdfFileInput: !!pdfFileInput,
                    fileNameSpan: !!fileNameSpan,
                    pdfEditor: !!pdfEditor
                });
            }
            
            // Prevent default drag and drop
            document.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
            
            document.addEventListener('drop', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const files = e.dataTransfer.files;
                if (files.length > 0 && files[0].type === 'application/pdf') {
                    const dataTransfer = new DataTransfer();
                    dataTransfer.items.add(files[0]);
                    pdfFileInput.files = dataTransfer.files;
                    
                    fileNameSpan.textContent = files[0].name;
                    pdfEditor.loadPDF(pdfFileInput);
                }
            });
            
            console.log('Editor Visual PDF pronto!');
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Escape to close
            if (e.key === 'Escape') {
                if (confirm('Deseja fechar o editor? Alterações não salvas serão perdidas.')) {
                    window.close();
                }
            }
        });
    </script>
</body>
</html>

