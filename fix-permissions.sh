#!/bin/bash
# Script para corrigir permissões do ToolHub

echo "🔧 Corrigindo permissões do ToolHub..."

# Detectar usuário do Apache
APACHE_USER=$(ps aux | grep -E "apache2|httpd" | grep -v grep | head -1 | awk '{print $1}')

if [ "$APACHE_USER" = "root" ]; then
    # Se o processo pai é root, pegar o usuário worker
    APACHE_USER=$(ps aux | grep -E "apache2|httpd" | grep -v grep | grep -v root | head -1 | awk '{print $1}')
fi

echo "👤 Usuário do Apache detectado: $APACHE_USER"
echo "📁 Diretório: $(pwd)"

# Dar permissões ao diretório de dados
echo "📝 Configurando permissões do diretório api/data/..."
chmod 755 api/data/

# Dar permissões ao arquivo tools.json
echo "📝 Configurando permissões do arquivo tools.json..."
chmod 666 api/data/tools.json

# Se tiver permissão de sudo, alterar o dono
if command -v sudo &> /dev/null; then
    echo "🔐 Tentando alterar dono para $APACHE_USER (requer sudo)..."
    sudo chown -R $APACHE_USER:$APACHE_USER api/data/ 2>/dev/null && echo "✅ Dono alterado!" || echo "⚠️ Não foi possível alterar o dono (executar manualmente)"
else
    echo "⚠️ sudo não disponível. Execute manualmente:"
    echo "   sudo chown -R $APACHE_USER:$APACHE_USER api/data/"
fi

echo ""
echo "📊 Permissões atuais:"
ls -la api/data/

echo ""
echo "✅ Script concluído!"
echo "🧪 Teste criando uma ferramenta no painel admin: http://localhost/ToolHub/admin.php"

