<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

if (!isset($input['url']) || empty($input['url'])) {
    http_response_code(400);
    echo json_encode(['error' => 'URL é obrigatória']);
    exit;
}

$url = $input['url'];
$format = $input['format'] ?? 'mp4';
$quality = $input['quality'] ?? 'best';

// Validar URL do YouTube
if (!preg_match('/^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/', $url)) {
    http_response_code(400);
    echo json_encode(['error' => 'URL inválida do YouTube']);
    exit;
}

try {
    // Extrair ID do vídeo
    $videoId = extractVideoId($url);
    if (!$videoId) {
        throw new Exception('Não foi possível extrair o ID do vídeo');
    }
    
    // Simular download (em produção, usar yt-dlp ou similar)
    simulateDownload($videoId, $format, $quality);
    
} catch (Exception $e) {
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

function simulateDownload($videoId, $format, $quality) {
    // Simular informações do arquivo
    $fileName = "video_{$videoId}.{$format}";
    $fileSize = rand(10000000, 100000000); // 10MB a 100MB
    
    // Headers para download
    header('Content-Type: application/octet-stream');
    header('Content-Disposition: attachment; filename="' . $fileName . '"');
    header('Content-Length: ' . $fileSize);
    header('Cache-Control: no-cache, must-revalidate');
    header('Pragma: no-cache');
    
    // Simular dados do arquivo
    $chunkSize = 8192; // 8KB por chunk
    $totalChunks = ceil($fileSize / $chunkSize);
    
    for ($i = 0; $i < $totalChunks; $i++) {
        // Simular dados binários
        $chunk = str_repeat(chr(rand(0, 255)), min($chunkSize, $fileSize - ($i * $chunkSize)));
        echo $chunk;
        
        // Flush para enviar dados imediatamente
        if (ob_get_level()) {
            ob_flush();
        }
        flush();
        
        // Pequena pausa para simular velocidade de download
        usleep(10000); // 10ms
    }
}

// Função para download real usando yt-dlp (comentada para demonstração)
/*
function realDownload($videoId, $format, $quality) {
    // Verificar se yt-dlp está instalado
    $ytdlpPath = '/usr/local/bin/yt-dlp'; // ou onde estiver instalado
    
    if (!file_exists($ytdlpPath)) {
        throw new Exception('yt-dlp não está instalado no servidor');
    }
    
    // Construir URL do vídeo
    $videoUrl = "https://www.youtube.com/watch?v={$videoId}";
    
    // Definir formato baseado na escolha do usuário
    $formatString = '';
    if ($format === 'mp3') {
        $formatString = 'bestaudio[ext=m4a]/bestaudio';
    } else {
        switch ($quality) {
            case '1080p':
                $formatString = 'best[height<=1080][ext=mp4]/best[height<=1080]';
                break;
            case '720p':
                $formatString = 'best[height<=720][ext=mp4]/best[height<=720]';
                break;
            case '480p':
                $formatString = 'best[height<=480][ext=mp4]/best[height<=480]';
                break;
            case '360p':
                $formatString = 'best[height<=360][ext=mp4]/best[height<=360]';
                break;
            default:
                $formatString = 'best[ext=mp4]/best';
        }
    }
    
    // Comando yt-dlp
    $command = escapeshellcmd($ytdlpPath) . ' ' . 
               escapeshellarg($videoUrl) . ' ' .
               '--format ' . escapeshellarg($formatString) . ' ' .
               '--output ' . escapeshellarg('/tmp/%(title)s.%(ext)s') . ' ' .
               '--no-playlist';
    
    // Executar comando
    $output = [];
    $returnCode = 0;
    exec($command . ' 2>&1', $output, $returnCode);
    
    if ($returnCode !== 0) {
        throw new Exception('Erro ao baixar vídeo: ' . implode(' ', $output));
    }
    
    // Encontrar arquivo baixado
    $files = glob('/tmp/*.{mp4,mp3,webm,avi}', GLOB_BRACE);
    $latestFile = null;
    $latestTime = 0;
    
    foreach ($files as $file) {
        $time = filemtime($file);
        if ($time > $latestTime) {
            $latestTime = $time;
            $latestFile = $file;
        }
    }
    
    if (!$latestFile || !file_exists($latestFile)) {
        throw new Exception('Arquivo baixado não encontrado');
    }
    
    // Enviar arquivo
    $fileName = basename($latestFile);
    $fileSize = filesize($latestFile);
    
    header('Content-Type: application/octet-stream');
    header('Content-Disposition: attachment; filename="' . $fileName . '"');
    header('Content-Length: ' . $fileSize);
    
    readfile($latestFile);
    
    // Limpar arquivo temporário
    unlink($latestFile);
}
*/
?>
