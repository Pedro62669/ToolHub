#!/bin/bash

# Script para gerar ícones do ToolHub em diferentes formatos
# Requer: imagemagick, inkscape (opcional)

echo "🔧 Gerando ícones do ToolHub..."

# Criar diretório de ícones se não existir
mkdir -p assets/images/icons

# Função para criar ícone PNG simples usando imagemagick
create_png_icon() {
    local size=$1
    local filename=$2
    
    echo "Criando ícone ${size}x${size}..."
    
    # Criar ícone usando imagemagick (se disponível)
    if command -v convert &> /dev/null; then
        convert -size ${size}x${size} xc:transparent \
            -fill "#667eea" -draw "circle $((size/2)),$((size/2)) $((size/2)),$((size/2-10))" \
            -fill "white" -pointsize $((size/8)) -gravity center -annotate +0+$((size/4)) "T" \
            "assets/images/icons/${filename}"
        echo "✅ Ícone ${filename} criado"
    else
        echo "⚠️ ImageMagick não encontrado, criando SVG..."
        # Criar SVG como fallback
        cat > "assets/images/icons/${filename%.*}.svg" << EOF
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <defs>
    <linearGradient id="bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <circle cx="$((size/2))" cy="$((size/2))" r="$((size/2-5))" fill="url(#bg-gradient)"/>
  
  <g transform="translate($((size/2)), $((size/2)))">
    <rect x="-$((size/8))" y="-$((size/16))" width="$((size/8))" height="$((size/8))" rx="$((size/32))" fill="white" opacity="0.9"/>
    <rect x="0" y="-$((size/16))" width="$((size/8))" height="$((size/8))" rx="$((size/32))" fill="white" opacity="0.9"/>
    <circle cx="$((size/16))" cy="0" r="$((size/16))" fill="none" stroke="white" stroke-width="$((size/64))" opacity="0.9"/>
  </g>
  
  <text x="$((size/2))" y="$((size*3/4))" font-family="Arial" font-size="$((size/8))" font-weight="bold" text-anchor="middle" fill="white" opacity="0.9">T</text>
</svg>
EOF
        echo "✅ SVG ${filename%.*}.svg criado"
    fi
}

# Gerar ícones em diferentes tamanhos
create_png_icon 16 "favicon-16x16.png"
create_png_icon 32 "favicon-32x32.png"
create_png_icon 48 "icon-48x48.png"
create_png_icon 64 "icon-64x64.png"
create_png_icon 72 "icon-72x72.png"
create_png_icon 96 "icon-96x96.png"
create_png_icon 128 "icon-128x128.png"
create_png_icon 144 "icon-144x144.png"
create_png_icon 152 "icon-152x152.png"
create_png_icon 180 "icon-180x180.png"
create_png_icon 192 "icon-192x192.png"
create_png_icon 256 "icon-256x256.png"
create_png_icon 384 "icon-384x384.png"
create_png_icon 512 "icon-512x512.png"

# Criar favicon.ico (múltiplos tamanhos)
if command -v convert &> /dev/null; then
    echo "Criando favicon.ico..."
    convert assets/images/icons/favicon-16x16.png assets/images/icons/favicon-32x32.png assets/images/icons/icon-48x48.png assets/images/favicon.ico
    echo "✅ favicon.ico criado"
else
    echo "⚠️ ImageMagick não encontrado, copiando SVG como favicon..."
    cp assets/images/favicon-32x32.svg assets/images/favicon.ico
fi

# Criar apple-touch-icon
if [ -f "assets/images/icons/icon-180x180.png" ]; then
    cp assets/images/icons/icon-180x180.png assets/images/apple-touch-icon.png
    echo "✅ apple-touch-icon.png criado"
fi

echo "🎉 Ícones gerados com sucesso!"
echo "📁 Localização: assets/images/icons/"
echo ""
echo "Para usar os ícones:"
echo "1. Copie os arquivos PNG para assets/images/"
echo "2. Atualize as referências no manifest.json e index.php"
echo "3. Teste em diferentes dispositivos"