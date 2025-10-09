# ToolHub - Versão PHP

Uma versão completa do ToolHub desenvolvida em PHP, JavaScript, HTML e CSS puro, mantendo todas as funcionalidades da versão React original.

## 🚀 Características

- **Backend PHP** com API REST completa
- **Frontend JavaScript Vanilla** sem frameworks
- **CSS puro** replicando o design do Tailwind
- **Persistência de dados** em arquivo JSON
- **Interface responsiva** e moderna
- **CRUD completo** de ferramentas
- **Sistema de categorização**
- **Busca e filtros**
- **Painel administrativo**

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
├── index.php              # Página principal
├── admin.php              # Painel administrativo
├── 404.html               # Página de erro 404
├── 500.html               # Página de erro 500
├── README.md              # Este arquivo
├── api/                   # Backend API
│   ├── index.php          # Roteador da API
│   ├── ToolService.php    # Serviço de gerenciamento de ferramentas
│   ├── .htaccess          # Configuração de rotas limpas
│   └── data/              # Dados persistidos
│       └── tools.json     # Arquivo de dados das ferramentas
└── assets/                # Assets frontend
    ├── css/
    │   └── style.css      # Estilos principais (1,305 linhas)
    ├── js/
    │   ├── app.js         # Lógica principal da aplicação
    │   ├── admin.js       # JavaScript do painel admin
    │   ├── init.js        # Inicialização e verificação da API
    │   └── webtools.js    # Web Tools completas (3,564 linhas)
    └── images/
        └── favicon.ico    # Ícone do site

Total: 15 arquivos essenciais | ~5,500 linhas de código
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
Todas as 23 funcionalidades implementadas em `assets/js/webtools.js`.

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
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Abra um Pull Request

## 📄 Licença

Este projeto está sob licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 💡 Futuras Melhorias

- [ ] Autenticação de usuários para área admin
- [ ] Upload de imagens/ícones para ferramentas
- [ ] Sistema de avaliações e comentários
- [ ] Integração com banco de dados (MySQL/PostgreSQL)
- [ ] Cache de dados (Redis/Memcached)
- [ ] Paginação na listagem de ferramentas
- [ ] Exportação de dados (CSV, Excel)
- [ ] Tema escuro (dark mode)
- [ ] PWA (Progressive Web App)
- [ ] API de busca avançada
- [ ] Estatísticas de uso das ferramentas
