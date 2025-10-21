#!/bin/bash

# Script para instalar ícone do ToolHub no Kubuntu/Linux
# Execute com: bash install-icon-linux.sh

echo "🔧 Instalando ícone do ToolHub no Kubuntu..."

# Verificar se está rodando como root ou com sudo
if [ "$EUID" -eq 0 ]; then
    echo "⚠️ Executando como root. Isso é necessário para instalar ícones do sistema."
else
    echo "❌ Este script precisa ser executado como root ou com sudo"
    echo "Execute: sudo bash install-icon-linux.sh"
    exit 1
fi

# Diretórios de ícones do sistema
ICON_DIR="/usr/share/icons/hicolor"
DESKTOP_DIR="/usr/share/applications"
LOCAL_ICON_DIR="$HOME/.local/share/icons"
LOCAL_DESKTOP_DIR="$HOME/.local/share/applications"

# Criar diretórios se não existirem
mkdir -p "$ICON_DIR"/{16x16,32x32,48x48,64x64,128x128,256x256}/apps
mkdir -p "$LOCAL_ICON_DIR"/{16x16,32x32,48x48,64x64,128x128,256x256}/apps
mkdir -p "$LOCAL_DESKTOP_DIR"

echo "📁 Criando ícones PNG a partir dos SVGs..."

# Função para criar ícone PNG simples usando imagemagick ou fallback
create_png_icon() {
    local size=$1
    local output=$2
    
    if command -v convert &> /dev/null; then
        # Usar ImageMagick se disponível
        convert -size ${size}x${size} xc:transparent \
            -fill "#667eea" -draw "circle $((size/2)),$((size/2)) $((size/2)),$((size/2-2))" \
            -fill "white" -pointsize $((size/4)) -gravity center -annotate +0+$((size/6)) "T" \
            "$output"
        echo "✅ Ícone ${size}x${size} criado com ImageMagick"
    else
        # Fallback: criar um ícone simples usando echo e base64
        echo "⚠️ ImageMagick não encontrado, criando ícone básico..."
        # Criar um ícone SVG simples como fallback
        cat > "${output%.*}.svg" << EOF
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <circle cx="$((size/2))" cy="$((size/2))" r="$((size/2-2))" fill="#667eea"/>
  <text x="$((size/2))" y="$((size*3/4))" font-family="Arial" font-size="$((size/4))" font-weight="bold" text-anchor="middle" fill="white">T</text>
</svg>
EOF
        echo "✅ Ícone SVG ${size}x${size} criado como fallback"
    fi
}

# Criar ícones em diferentes tamanhos
create_png_icon 16 "/tmp/toolhub-16x16.png"
create_png_icon 32 "/tmp/toolhub-32x32.png"
create_png_icon 48 "/tmp/toolhub-48x48.png"
create_png_icon 64 "/tmp/toolhub-64x64.png"
create_png_icon 128 "/tmp/toolhub-128x128.png"
create_png_icon 256 "/tmp/toolhub-256x256.png"

echo "📋 Instalando ícones no sistema..."

# Copiar ícones para diretórios do sistema
cp /tmp/toolhub-16x16.png "$ICON_DIR/16x16/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone 16x16"
cp /tmp/toolhub-32x32.png "$ICON_DIR/32x32/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone 32x32"
cp /tmp/toolhub-48x48.png "$ICON_DIR/48x48/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone 48x48"
cp /tmp/toolhub-64x64.png "$ICON_DIR/64x64/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone 64x64"
cp /tmp/toolhub-128x128.png "$ICON_DIR/128x128/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone 128x128"
cp /tmp/toolhub-256x256.png "$ICON_DIR/256x256/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone 256x256"

# Copiar para diretório local do usuário também
cp /tmp/toolhub-16x16.png "$LOCAL_ICON_DIR/16x16/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone local 16x16"
cp /tmp/toolhub-32x32.png "$LOCAL_ICON_DIR/32x32/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone local 32x32"
cp /tmp/toolhub-48x48.png "$LOCAL_ICON_DIR/48x48/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone local 48x48"
cp /tmp/toolhub-64x64.png "$LOCAL_ICON_DIR/64x64/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone local 64x64"
cp /tmp/toolhub-128x128.png "$LOCAL_ICON_DIR/128x128/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone local 128x128"
cp /tmp/toolhub-256x256.png "$LOCAL_ICON_DIR/256x256/apps/toolhub.png" 2>/dev/null || echo "⚠️ Não foi possível copiar ícone local 256x256"

echo "📄 Instalando arquivo .desktop..."

# Copiar arquivo .desktop
cp toolhub.desktop "$DESKTOP_DIR/toolhub.desktop" 2>/dev/null || echo "⚠️ Não foi possível copiar .desktop para sistema"
cp toolhub.desktop "$LOCAL_DESKTOP_DIR/toolhub.desktop" 2>/dev/null || echo "⚠️ Não foi possível copiar .desktop para usuário"

# Tornar executável
chmod +x "$DESKTOP_DIR/toolhub.desktop" 2>/dev/null || true
chmod +x "$LOCAL_DESKTOP_DIR/toolhub.desktop" 2>/dev/null || true

echo "🔄 Atualizando cache de ícones..."

# Atualizar cache de ícones
if command -v gtk-update-icon-cache &> /dev/null; then
    gtk-update-icon-cache -f -t "$ICON_DIR" 2>/dev/null || echo "⚠️ Não foi possível atualizar cache do sistema"
    gtk-update-icon-cache -f -t "$LOCAL_ICON_DIR" 2>/dev/null || echo "⚠️ Não foi possível atualizar cache local"
fi

if command -v update-desktop-database &> /dev/null; then
    update-desktop-database "$DESKTOP_DIR" 2>/dev/null || echo "⚠️ Não foi possível atualizar database do sistema"
    update-desktop-database "$LOCAL_DESKTOP_DIR" 2>/dev/null || echo "⚠️ Não foi possível atualizar database local"
fi

# Limpar arquivos temporários
rm -f /tmp/toolhub-*.png

echo ""
echo "🎉 Instalação concluída!"
echo ""
echo "📋 Próximos passos:"
echo "1. Reinicie o sistema ou faça logout/login"
echo "2. Procure por 'ToolHub' no menu de aplicações"
echo "3. Ou execute: gtk-launch toolhub"
echo ""
echo "🔍 Para verificar se funcionou:"
echo "- ls $ICON_DIR/*/apps/toolhub.png"
echo "- ls $LOCAL_ICON_DIR/*/apps/toolhub.png"
echo "- ls $DESKTOP_DIR/toolhub.desktop"
echo "- ls $LOCAL_DESKTOP_DIR/toolhub.desktop"
echo ""
echo "🐛 Se não funcionar:"
echo "1. Verifique se o Chrome/Chromium está instalado"
echo "2. Ajuste o comando 'Exec' no arquivo .desktop"
echo "3. Execute: sudo apt install imagemagick (para ícones melhores)"
