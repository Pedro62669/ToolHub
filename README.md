# ToolHub - Plataforma Completa de Ferramentas

Uma plataforma moderna e completa desenvolvida em PHP, JavaScript, HTML e CSS puro, oferecendo gerenciamento de ferramentas e um conjunto abrangente de Web Tools profissionais.

## 🚀 Características Principais

### 📦 Gerenciamento de Ferramentas
- **Backend PHP** com API REST completa
- **Frontend JavaScript Vanilla** sem dependências externas
- **CSS puro** com design moderno e responsivo
- **Persistência de dados** em arquivo JSON
- **CRUD completo** de ferramentas
- **Sistema de categorização** inteligente
- **Busca e filtros** avançados
- **Painel administrativo** completo

### 🛠️ Web Tools Profissionais
- **Editor PDF Avançado** com 23+ funcionalidades
- **YouTube Downloader** para vídeos e áudio
- **Ferramentas de Texto** (contador, formatação, conversões)
- **Ferramentas de Imagem** (redimensionar, converter, otimizar)
- **Ferramentas de Código** (formatadores, validadores)
- **Utilitários Diversos** (geradores, calculadoras)

## ✨ Funcionalidades Detalhadas

### 📄 Editor PDF Avançado
- **Ferramentas de desenho**: Caneta, retângulo, círculo, linha, texto
- **Manipulação de páginas**: Adicionar, remover, rotacionar, extrair
- **Anotações**: Texto, formas, imagens, anexos
- **Exportação**: PDF, PNG, JPEG com diferentes qualidades
- **Histórico**: Undo/Redo com sistema de snapshots
- **Propriedades**: Cores, tamanhos, opacidade, fontes customizadas
- **Interface**: Canvas responsivo, toolbar dinâmica, painel de propriedades

### 📺 YouTube Downloader
- **Análise de vídeos**: Título, duração, canal, thumbnail
- **Formatos suportados**: MP4, MP3, WebM, AVI
- **Qualidades**: 1080p, 720p, 480p, 360p, melhor disponível
- **Validação**: URLs do YouTube com regex avançada
- **Progresso**: Barra de progresso em tempo real
- **API REST**: Endpoints para info e download
- **CORS**: Configuração completa para requisições cross-origin

### 🎨 Interface e UX
- **Design responsivo**: Mobile-first com breakpoints otimizados
- **Temas**: Claro e escuro com transições suaves
- **Animações**: Transições CSS3 e micro-interações
- **Feedback visual**: Toasts, loading states, progress bars
- **Acessibilidade**: Navegação por teclado, contraste adequado
- **Performance**: Lazy loading, cache de assets, otimizações

## 📋 Pré-requisitos

- PHP 7.4 ou superior
- Servidor web (Apache/Nginx) com mod_rewrite habilitado
- XAMPP, WAMP, LAMP ou similar

## 🛠️ Instalação

1. **Clone ou copie** os arquivos para seu servidor web:
   ```bash
   # Se usando XAMPP, copie para:
   C:\xampp\htdocs\ToolHub\
   ```

2. **Configure o servidor web**:
   - Certifique-se de que o mod_rewrite está habilitado
   - As rotas da API usam .htaccess para URLs limpas

3. **Permissões de arquivo**:
   ```bash
   # Dê permissão de escrita para o diretório de dados
   chmod 755 api/data/
   chmod 666 api/data/tools.json
   ```

4. **Acesse a aplicação**:
   ```
   http://localhost/ToolHub/
   ```

## 📁 Estrutura do Projeto

```
ToolHub/
├── index.php                    # Página principal com Web Tools
├── admin.php                    # Painel administrativo
├── 404.html                     # Página de erro 404
├── 500.html                     # Página de erro 500
├── README.md                    # Este arquivo
├── api/                         # Backend API
│   ├── index.php               # Roteador da API
│   ├── ToolService.php         # Serviço de gerenciamento de ferramentas
│   ├── .htaccess               # Configuração de rotas limpas
│   ├── data/                   # Dados persistidos
│   │   └── tools.json          # Arquivo de dados das ferramentas
│   └── youtube/                # API do YouTube Downloader
│       ├── info.php            # Informações de vídeos
│       ├── download.php        # Download de vídeos
│       ├── debug.php           # Debug da API
│       └── .htaccess           # Configuração CORS
└── assets/                      # Assets frontend
    ├── css/
    │   ├── style.css           # Estilos principais (2,300+ linhas)
    │   └── pdf-editor.css      # Estilos do editor PDF (875 linhas)
    ├── js/
    │   ├── app.js              # Lógica principal da aplicação
    │   ├── admin.js            # JavaScript do painel admin
    │   ├── init.js             # Inicialização e verificação da API
    │   ├── theme-manager.js    # Gerenciador de temas
    │   ├── webtools.js         # Web Tools completas (4,000+ linhas)
    │   └── pdf-canvas-editor.js # Editor PDF avançado
    └── images/
        └── favicon.ico         # Ícone do site

Total: 20+ arquivos essenciais | ~8,000+ linhas de código
```

## 🔌 Endpoints da API

### Ferramentas
- `GET /api/tools` - Lista todas as ferramentas
- `GET /api/tools/{id}` - Busca ferramenta por ID
- `POST /api/tools` - Cria nova ferramenta
- `PUT /api/tools/{id}` - Atualiza ferramenta
- `DELETE /api/tools/{id}` - Remove ferramenta

### Categorias
- `GET /api/categories` - Lista todas as categorias

### YouTube Downloader
- `POST /api/youtube/info` - Analisa informações do vídeo
- `POST /api/youtube/download` - Inicia download do vídeo
- `POST /api/youtube/debug` - Debug da API (desenvolvimento)

### Utilitários
- `POST /api/reset` - Restaura dados para o estado inicial

## 💻 Exemplos de Uso

### Criar uma nova ferramenta
```javascript
fetch('/ToolHub/api/tools', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        name: 'Nova Ferramenta',
        description: 'Descrição da ferramenta',
        category: 'development',
        downloadUrl: 'https://exemplo.com/download',
        tags: ['tag1', 'tag2'],
        isPopular: false
    })
});
```

### Buscar ferramentas
```javascript
fetch('/ToolHub/api/tools')
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('Ferramentas:', data.data);
        }
    });
```

### Analisar vídeo do YouTube
```javascript
fetch('/ToolHub/api/youtube/info', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    })
})
.then(response => response.json())
.then(data => {
    console.log('Informações do vídeo:', data);
});
```

### Baixar vídeo do YouTube
```javascript
fetch('/ToolHub/api/youtube/download', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        format: 'mp4',
        quality: '720p'
    })
})
.then(response => response.blob())
.then(blob => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'video.mp4';
    a.click();
});
```

## 🎨 Personalização

### Cores e Estilos
Edite o arquivo `assets/css/style.css` para personalizar:
- Paleta de cores (variáveis CSS no `:root`)
- Gradientes
- Sombras
- Espaçamentos

### Categorias
Edite o método `getCategories()` em `api/ToolService.php` para adicionar/modificar categorias.

### Dados Iniciais
Modifique o array `$mockData` em `api/ToolService.php` para alterar as ferramentas iniciais.

## 🔧 Configuração

### API
A API funciona com rotas limpas via `.htaccess` no diretório `api/`.
Não há arquivo de configuração separado - tudo está autocontido.

### Web Tools PDF
Utiliza **pdf-lib v1.17.1** via CDN (carregado no `index.php`).
Todas as 23+ funcionalidades implementadas em `assets/js/webtools.js` e `assets/js/pdf-canvas-editor.js`.

### YouTube Downloader
API completa com validação de URLs, análise de vídeos e download em múltiplos formatos.
Implementado em `api/youtube/` com suporte a CORS e tratamento de erros.

## 📱 Responsividade

A aplicação é totalmente responsiva com breakpoints:
- **Desktop**: > 768px
- **Tablet**: 768px - 480px  
- **Mobile**: < 480px

## 🚀 Deploy

### Servidor Compartilhado
1. Faça upload dos arquivos via FTP
2. Configure permissões do diretório `api/data/`
3. Ajuste caminhos no `config.php` se necessário

### VPS/Servidor Próprio
1. Configure virtual host
2. Habilite mod_rewrite
3. Configure permissões adequadas
4. Considere usar HTTPS em produção

## 🔒 Segurança

### Recomendações para Produção
- Configure permissões restritivas nos arquivos (755 para pastas, 644 para arquivos)
- Use HTTPS em produção
- Implemente validação mais robusta na API
- Adicione autenticação para área admin
- Faça backup regular do arquivo `tools.json`
- Restrinja CORS na API (atualmente aceita `*`)
- Configure páginas de erro (404.html e 500.html) no Apache/Nginx

## 🐛 Troubleshooting

### Problema: API não funciona
- Verifique se mod_rewrite está habilitado
- Confirme se .htaccess está presente na pasta api/
- Verifique permissões de arquivo

### Problema: Dados não persistem
- Verifique permissões de escrita em `api/data/`
- Confirme se o diretório `api/data/` existe

### Problema: Estilos não carregam
- Verifique caminhos relativos no HTML
- Confirme se arquivos CSS existem
- Verifique console do navegador para erros

## 📝 Changelog

### v3.0.0 (Outubro de 2025) - **Atualização Principal**
- 🆕 **YouTube Downloader** completo com API própria
- 🆕 **Editor PDF Avançado** com ferramenta de caneta
- 🆕 **Sistema de temas** (claro/escuro)
- 🆕 **Interface responsiva** melhorada
- 🔧 **API REST** expandida com novos endpoints
- 🎨 **Design modernizado** com CSS avançado
- 🐛 **Correções** de bugs e melhorias de performance
- 📱 **Mobile-first** design aprimorado

### v2.0.0 (3 de Outubro de 2025)
- ✨ 23 funcionalidades PDF completas usando pdf-lib
- ✨ Interface organizada em 6 categorias
- 🧹 Limpeza completa: 770 → 15 arquivos essenciais
- 🔧 API com rotas dinâmicas e .htaccess
- ♻️ Removido código Python não utilizado
- 🎨 Interface PDF profissional e moderna
- 📦 Projeto otimizado para produção

### v1.0.0 (Janeiro de 2024)
- Implementação inicial completa
- CRUD de ferramentas funcionando
- Interface responsiva
- Painel administrativo
- Sistema de categorias
- Persistência em JSON

## 🤝 Contribuindo

Para contribuir com melhorias:
1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

### 📋 Diretrizes de Contribuição
- Siga o padrão de código existente
- Adicione comentários em português para novas funcionalidades
- Teste suas alterações antes de submeter
- Mantenha a compatibilidade com versões anteriores
- Documente novas APIs e endpoints

### 🐛 Reportando Bugs
1. Verifique se o bug já foi reportado
2. Use o template de issue fornecido
3. Inclua informações do ambiente (PHP, navegador, OS)
4. Adicione screenshots se aplicável
5. Descreva os passos para reproduzir o problema

## 📄 Licença

Este projeto está sob licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 💡 Futuras Melhorias

### 🚀 Funcionalidades Planejadas
- [ ] **Autenticação de usuários** para área admin
- [ ] **Upload de imagens/ícones** para ferramentas
- [ ] **Sistema de avaliações** e comentários
- [ ] **Integração com banco de dados** (MySQL/PostgreSQL)
- [ ] **Cache de dados** (Redis/Memcached)
- [ ] **Paginação** na listagem de ferramentas
- [ ] **Exportação de dados** (CSV, Excel)
- [ ] **PWA** (Progressive Web App)
- [ ] **API de busca avançada**
- [ ] **Estatísticas de uso** das ferramentas

### 🛠️ Web Tools Adicionais
- [ ] **Editor de Imagens** online
- [ ] **Conversor de formatos** (vídeo, áudio, imagem)
- [ ] **Gerador de QR Code**
- [ ] **Calculadora científica**
- [ ] **Editor de código** online
- [ ] **Compressor de arquivos**
- [ ] **Gerador de senhas** seguro
- [ ] **Validador de CPF/CNPJ**

### 📱 Melhorias de Interface
- [ ] **Modo offline** para Web Tools
- [ ] **Atalhos de teclado** personalizáveis
- [ ] **Drag & drop** para uploads
- [ ] **Notificações push** para downloads
- [ ] **Histórico de ações** do usuário
- [ ] **Favoritos** de ferramentas
- [ ] **Compartilhamento** de ferramentas
- [ ] **Temas personalizáveis** pelo usuário
