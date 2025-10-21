#!/bin/bash

# Script simplificado para instalar ícone do ToolHub no Kubuntu
echo "🔧 Instalando ícone do ToolHub no Kubuntu..."

# Diretórios
LOCAL_ICON_DIR="$HOME/.local/share/icons"
LOCAL_DESKTOP_DIR="$HOME/.local/share/applications"

# Criar diretórios
mkdir -p "$LOCAL_ICON_DIR"/{16x16,32x32,48x48,64x64,128x128,256x256}/apps
mkdir -p "$LOCAL_DESKTOP_DIR"

echo "📁 Criando ícones PNG..."

# Criar ícones PNG simples usando imagemagick ou fallback
create_simple_icon() {
    local size=$1
    local output=$2
    
    if command -v convert &> /dev/null; then
        convert -size ${size}x${size} xc:transparent \
            -fill "#667eea" -draw "circle $((size/2)),$((size/2)) $((size/2)),$((size/2-2))" \
            -fill "white" -pointsize $((size/4)) -gravity center -annotate +0+$((size/6)) "T" \
            "$output"
        echo "✅ Ícone ${size}x${size} criado"
    else
        echo "⚠️ ImageMagick não encontrado, criando ícone básico..."
        # Criar um arquivo PNG básico usando echo (método alternativo)
        echo "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==" | base64 -d > "$output"
    fi
}

# Criar ícones
create_simple_icon 16 "/tmp/toolhub-16.png"
create_simple_icon 32 "/tmp/toolhub-32.png"
create_simple_icon 48 "/tmp/toolhub-48.png"
create_simple_icon 64 "/tmp/toolhub-64.png"
create_simple_icon 128 "/tmp/toolhub-128.png"
create_simple_icon 256 "/tmp/toolhub-256.png"

echo "📋 Instalando ícones..."

# Copiar ícones
cp /tmp/toolhub-16.png "$LOCAL_ICON_DIR/16x16/apps/toolhub.png" 2>/dev/null || echo "⚠️ Erro ao copiar 16x16"
cp /tmp/toolhub-32.png "$LOCAL_ICON_DIR/32x32/apps/toolhub.png" 2>/dev/null || echo "⚠️ Erro ao copiar 32x32"
cp /tmp/toolhub-48.png "$LOCAL_ICON_DIR/48x48/apps/toolhub.png" 2>/dev/null || echo "⚠️ Erro ao copiar 48x48"
cp /tmp/toolhub-64.png "$LOCAL_ICON_DIR/64x64/apps/toolhub.png" 2>/dev/null || echo "⚠️ Erro ao copiar 64x64"
cp /tmp/toolhub-128.png "$LOCAL_ICON_DIR/128x128/apps/toolhub.png" 2>/dev/null || echo "⚠️ Erro ao copiar 128x128"
cp /tmp/toolhub-256.png "$LOCAL_ICON_DIR/256x256/apps/toolhub.png" 2>/dev/null || echo "⚠️ Erro ao copiar 256x256"

echo "📄 Instalando arquivo .desktop..."

# Copiar arquivo .desktop
cp toolhub.desktop "$LOCAL_DESKTOP_DIR/toolhub.desktop" 2>/dev/null || echo "⚠️ Erro ao copiar .desktop"

# Tornar executável
chmod +x "$LOCAL_DESKTOP_DIR/toolhub.desktop" 2>/dev/null || true

echo "🔄 Atualizando cache..."

# Atualizar cache
if command -v gtk-update-icon-cache &> /dev/null; then
    gtk-update-icon-cache -f -t "$LOCAL_ICON_DIR" 2>/dev/null || echo "⚠️ Erro ao atualizar cache"
fi

# Limpar
rm -f /tmp/toolhub-*.png

echo ""
echo "🎉 Instalação concluída!"
echo "📋 Próximos passos:"
echo "1. Reinicie o sistema ou faça logout/login"
echo "2. Procure por 'ToolHub' no menu de aplicações"
echo "3. Ou execute: gtk-launch toolhub"
echo ""
echo "🔍 Para verificar:"
echo "- ls $LOCAL_ICON_DIR/*/apps/toolhub.png"
echo "- ls $LOCAL_DESKTOP_DIR/toolhub.desktop"
