<?php
// Teste simples da função extractVideoId
function extractVideoId($url) {
    $patterns = [
        '/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/',
        '/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/',
        '/youtube\.com\/v\/([a-zA-Z0-9_-]{11})/'
    ];
    
    foreach ($patterns as $pattern) {
        if (preg_match($pattern, $url, $matches)) {
            return $matches[1];
        }
    }
    
    return null;
}

function getVideoInfo($videoId) {
    $mockData = [
        'title' => 'Vídeo de Exemplo - ' . substr($videoId, 0, 8),
        'duration' => '10:30',
        'channel' => 'Canal Exemplo',
        'thumbnail' => "https://img.youtube.com/vi/{$videoId}/maxresdefault.jpg",
        'description' => 'Descrição do vídeo de exemplo',
        'viewCount' => '1,234,567',
        'uploadDate' => '2024-01-15',
        'formats' => [
            ['format' => 'mp4', 'quality' => '1080p', 'size' => '45.2 MB'],
            ['format' => 'mp4', 'quality' => '720p', 'size' => '28.7 MB'],
            ['format' => 'mp4', 'quality' => '480p', 'size' => '18.3 MB'],
            ['format' => 'mp4', 'quality' => '360p', 'size' => '12.1 MB'],
            ['format' => 'mp3', 'quality' => '128kbps', 'size' => '8.5 MB']
        ]
    ];
    
    return $mockData;
}

// Teste
$testUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
$videoId = extractVideoId($testUrl);

echo "URL: $testUrl\n";
echo "ID extraído: " . ($videoId ?: 'null') . "\n";

if ($videoId) {
    $info = getVideoInfo($videoId);
    echo "Informações:\n";
    echo json_encode($info, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
} else {
    echo "Erro: Não foi possível extrair o ID\n";
}
?>
