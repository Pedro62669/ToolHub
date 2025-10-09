<?php
// Configurar headers para CORS
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Lidar com requisições OPTIONS (preflight)
if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Verificar método
if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido. Use POST.']);
    exit;
}

// Obter dados de entrada
$rawInput = file_get_contents('php://input');
$input = json_decode($rawInput, true);

// Log para debug
error_log("YouTube API - Input recebido: " . $rawInput);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Dados JSON inválidos', 'raw_input' => $rawInput]);
    exit;
}

if (!isset($input['url']) || empty($input['url'])) {
    http_response_code(400);
    echo json_encode(['error' => 'URL é obrigatória']);
    exit;
}

$url = $input['url'];

// Validar URL do YouTube
if (!preg_match('/^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/', $url)) {
    http_response_code(400);
    echo json_encode(['error' => 'URL inválida do YouTube']);
    exit;
}

try {
    // Log da URL recebida
    error_log("YouTube API - URL recebida: " . $url);
    
    // Extrair ID do vídeo
    $videoId = extractVideoId($url);
    error_log("YouTube API - ID extraído: " . ($videoId ?: 'null'));
    
    if (!$videoId) {
        throw new Exception('Não foi possível extrair o ID do vídeo da URL: ' . $url);
    }
    
    // Obter informações do vídeo usando YouTube Data API v3 (simulado)
    $videoInfo = getVideoInfo($videoId);
    error_log("YouTube API - Informações obtidas: " . json_encode($videoInfo));
    
    echo json_encode($videoInfo);
    
} catch (Exception $e) {
    error_log("YouTube API - Erro: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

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
    // Simulação de dados do vídeo (em produção, usar YouTube Data API)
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

// Função para usar YouTube Data API real (comentada para demonstração)
/*
function getVideoInfoReal($videoId) {
    $apiKey = 'SUA_API_KEY_AQUI'; // Obter em https://console.developers.google.com/
    $url = "https://www.googleapis.com/youtube/v3/videos?id={$videoId}&part=snippet,contentDetails&key={$apiKey}";
    
    $response = file_get_contents($url);
    $data = json_decode($response, true);
    
    if (!isset($data['items'][0])) {
        throw new Exception('Vídeo não encontrado');
    }
    
    $video = $data['items'][0];
    $snippet = $video['snippet'];
    $contentDetails = $video['contentDetails'];
    
    return [
        'title' => $snippet['title'],
        'duration' => formatDuration($contentDetails['duration']),
        'channel' => $snippet['channelTitle'],
        'thumbnail' => $snippet['thumbnails']['maxres']['url'] ?? $snippet['thumbnails']['high']['url'],
        'description' => $snippet['description'],
        'uploadDate' => $snippet['publishedAt']
    ];
}

function formatDuration($iso8601) {
    $interval = new DateInterval($iso8601);
    $hours = $interval->h;
    $minutes = $interval->i;
    $seconds = $interval->s;
    
    if ($hours > 0) {
        return sprintf('%d:%02d:%02d', $hours, $minutes, $seconds);
    } else {
        return sprintf('%d:%02d', $minutes, $seconds);
    }
}
*/
?>
